let observer = null;

// Extract text from all containers with .r-adyw6z
function extractText() {
    const tabs = document.querySelectorAll("div.r-rjixqe");
    let markets = false;
    let marketColor;
    const colorDict = {};

    tabs.forEach (tab => {
        const tabText = tab.innerText.trim();
        if (tabText === "Markets") {
            if (tab.style.color) {
                marketColor = tab.style.color;
                if (colorDict[marketColor]) {
                    colorDict[marketColor] += 1;
                } else {
                    colorDict[marketColor] = 1
                }
            }
        }
        if (tabText === "Feed" || tabText === "Game") {
            if (tab.style.color) {
                const curColor = tab.style.color;
                if (colorDict[curColor]) {
                    colorDict[curColor] += 1;
                } else {
                    colorDict[curColor] = 1
                }
            }
        }
    })

    if (colorDict[marketColor] === 1) {
        markets = true;
    }

    const ufcTabs = document.querySelectorAll("div.r-633pao");
    let ufc = false;
    ufcTabs.forEach (tab => {
        const tabText = tab.innerText.trim();
        if (tabText === "Fight") ufc = true;     
    });


    const mTabs = [];
    let total = false, spread = false, rfi = false;
    const marketTabs = document.querySelectorAll("div.r-1qsk4np");
    marketTabs.forEach (tab => {
        const tabText = tab.innerText.trim();
        if (tabText === "Game Winner") {
            mTabs.push("Game Winner");
        }
        if (tabText === "Total") {
            total = true;
            mTabs.push("Total");
        }
        if (tabText === "Spread") {
            spread = true;
            mTabs.push("Spread");
        }
        if (tabText === "Run in 1st inning?") {
            rfi = true;
            mTabs.push("Run in 1st inning?");
        }
        if (tabText === "To Advance") {
            mTabs.push("To Advance");
        }
    });

    const rDivs = document.querySelectorAll("div.r-adyw6z");

    // Pair each rDiv with its previous sibling div
    const result = [];
    let totalSelected = 0;
    let maxSelected = 2;
    if (total) maxSelected += 2;
    if (spread) maxSelected += 2;
    if (rfi) maxSelected += 2;

    rDivs.forEach(rDiv => {
        const wrapper = rDiv.parentElement;                  // wrapper div around rDiv
        const prevDiv = wrapper.previousElementSibling;     // previous div (can be different for each rDiv)
        const prevText = prevDiv ? prevDiv.innerText.trim() : "";
        const rText = rDiv.innerText.trim();

        if (rText.endsWith("%") && totalSelected < maxSelected) {                          // filter by text ending with %
            result.push(prevText + "\n" + rText);
            totalSelected += 1;
        }
    });

    return [result, ufc, mTabs];
}

function extractGameLinesText() {
    const gameLines = Array.from(document.querySelectorAll("div.r-1qsk4np"))
        .find((div) => div.innerText.trim() === "Game Lines");
    const sibling = gameLines?.nextElementSibling;

    if (sibling?.tagName !== "DIV") return [];

    const isOdds = (text) => /^[+\-\u2212]\d+(?:\.\d+)?$/.test(text);
    return Array.from(sibling.querySelectorAll('div[tabindex="0"]'))
        .flatMap((outcome) => {
            const values = Array.from(outcome.querySelectorAll('div[dir="auto"]'))
                .map((element) => element.innerText.trim())
                .filter(Boolean);
            const odds = values.find(isOdds);
            const label = values.find((value) => !isOdds(value));

            return odds && label ? [{ label, odds }] : [];
        });
}

function isStrictNumberString(str) {
    return /^-?\d+(\.\d+)?$/.test(str);
}

function extractTeamName() {
    const rDivs = document.querySelectorAll("div.r-1e50gmw");

    const result = [];
    rDivs.forEach(rDiv => {
        const rTeamName = rDiv.innerText.trim();

        if ((!(isStrictNumberString(rTeamName[0]) && rTeamName.includes("-") || (isStrictNumberString(rTeamName[0]) && rTeamName.includes("·"))) || rTeamName.length > 9) && !isStrictNumberString(rTeamName)) {
            result.push(rTeamName);
        }
    })
    return [result[0] || "", result[1] || ""];
}

function extractPolls() {
    const containers = Array.from(document.querySelectorAll("div.r-1jnzvcq")).reverse();

    for (const container of containers) {
        const rList = container.children[0]?.children[0];
        if (!rList) continue;

        const pollList = [];
        const pollCards = Array.from(rList.children).sort((a, b) => {
            const aTop = a.firstElementChild?.getBoundingClientRect().top ?? 0;
            const bTop = b.firstElementChild?.getBoundingClientRect().top ?? 0;
            return aTop - bTop;
        });
        for (const child of pollCards) {
            const pollCard = child.firstElementChild;
            const pollName = pollCard?.querySelector("div[dir='auto'] span")?.innerText?.trim();
            const choicesContainer = pollCard?.querySelector("div.r-knv0ih");
            const pollStatusTexts = Array.from(pollCard?.querySelector("div.r-1h8ys4a")?.querySelectorAll("div[dir='auto']") || [])
                .map((element) => element.innerText.trim())
                .filter((text) => /^(closed|open|closes in|ends in)\b/i.test(text) || /^live$/i.test(text));
            const pollStatus = pollStatusTexts[0] || (/^live\b/i.test(pollName || "") ? "Live" : "Open");

            if (!pollName || !choicesContainer || /\bclosed\b/i.test(pollStatus)) continue;

            const choices = [];
            const odds = [];
            const chosen = [];
            const bets = [];
            let choiceElements = Array.from(choicesContainer.querySelectorAll('div[aria-disabled="true"][tabindex="-1"]'));
            if (!choiceElements.length) {
                choiceElements = Array.from(choicesContainer.querySelectorAll('div[tabindex="0"]'))
                    .filter((choice) => choice.innerText.trim() !== "View results");
            }

            for (const choice of choiceElements) {
                const rawChoiceText = choice.querySelector("div[dir='auto']")?.innerText?.replace(/\s+/g, " ").trim();
                if (!rawChoiceText) continue;

                const findAmericanOdds = (text) => (text.match(/[+\-\u2212]\s?\d+(?:\.\d+)?/g) || [])
                    .find((value) => Math.abs(Number(value.replace(/\s+/g, "").replace("\u2212", "-"))) >= 100) || "";
                const oddInLabel = findAmericanOdds(rawChoiceText);
                const odd = oddInLabel || findAmericanOdds(choice.innerText);
                const choiceText = rawChoiceText.replace(oddInLabel, "").trim();
                choices.push(choiceText);
                odds.push(odd
                    ? odd.replace(/\s+/g, "").replace("\u2212", "-")
                    : "");

                if (choice.style.backgroundColor) {
                    chosen.push(true);
                    const bet = choice.children[1]?.firstElementChild?.children[1]?.innerText?.trim();
                    bets.push(bet || 0);
                } else {
                    chosen.push(false);
                    bets.push(-1);
                }
            }

            if (choices.length) {
                pollList.push([pollName, choices, chosen, bets, pollStatus, odds]);
            }
        }

        if (pollList.length) return pollList;
    }

    return [];
}

function extractDOTD() {
    const divs = document.querySelector("div.r-16wqof.r-wk8lta");
    const teamNames = [];
    const teamOdds = [];
    const teamChosen = [];
    const teamSpreads = [];
    const teamMarkets = [];

    if (!divs) {
        return [teamNames, teamOdds, teamChosen, teamSpreads, teamMarkets];
    }

    const readDirectText = (element) => Array.from(element?.childNodes || [])
        .filter((node) => node.nodeType === Node.TEXT_NODE)
        .map((node) => node.textContent)
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();

    for (const teamDiv of divs.children) {
        const details = teamDiv.firstElementChild?.children?.[1];
        const outcomeElement = details?.firstElementChild;
        const renderedOutcomeText = outcomeElement?.innerText
            ?.replace(/\s+/g, " ")
            .trim() || "";
        const priceMatch = renderedOutcomeText.match(/(?:^|\s)([+-]\d{2,4})$/);
        const price = priceMatch?.[1]
            || outcomeElement?.querySelector("span")?.innerText?.trim()
            || "";
        const outcomeLabel = priceMatch
            ? renderedOutcomeText.slice(0, priceMatch.index).trim()
            : readDirectText(outcomeElement) || renderedOutcomeText;
        const chosenElement = details?.children?.[1]?.firstElementChild?.children?.[0];
        const chosenText = chosenElement?.innerText?.trim() || "";
        const chosenCount = chosenText.match(/\(([\d,.]+)\s*([km]?)\)/i)
            || chosenText.match(/^([\d,.]+)\s*([km]?)$/i);
        const countValue = Number(chosenCount?.[1]?.replace(/,/g, ""));
        const countMultiplier = chosenCount?.[2]?.toLowerCase() === "k"
            ? 1000
            : chosenCount?.[2]?.toLowerCase() === "m" ? 1000000 : 1;
        const chosen = Number.isFinite(countValue)
            ? String(Math.round(countValue * countMultiplier))
            : "";

        if (!details || !outcomeLabel || !chosen) {
            continue;
        }

        const spreadMatch = outcomeLabel.match(/(?:^|\s)([+-]\d+(?:\.\d+)?)\s*$/);
        const hasSpread = Boolean(spreadMatch);
        const name = hasSpread
            ? outcomeLabel.slice(0, spreadMatch.index).trim()
            : outcomeLabel;
        if (!name) continue;
        teamNames.push(name);
        teamOdds.push(hasSpread ? "+100" : price);
        teamChosen.push(chosen);
        teamSpreads.push(hasSpread ? spreadMatch[1] : "");
        teamMarkets.push(hasSpread ? "spread" : "moneyline");
    }

    return [teamNames, teamOdds, teamChosen, teamSpreads, teamMarkets];
}

// Start observing DOM changes for live updates
function startObserving() {
    observer?.disconnect();
    observer = null;
    let lastSerialized = "";
    let lastGameLinesText = "";

    const sendUpdate = () => {
        const [text, ufc, mTabs] = extractText();

        const teamName = extractTeamName();
        const pollList = extractPolls();
        const gameLinesOdds = extractGameLinesText();
        const serialized = JSON.stringify({ text, teamName, pollList, mTabs });
        if (serialized !== lastSerialized) {
            lastSerialized = serialized;
            chrome.runtime.sendMessage({ type: "POLL_UPDATE", text: pollList});
            chrome.runtime.sendMessage({ type: "TEXT_UPDATE_REAL", text: text, teamName: teamName, ufc: ufc, mTabs: mTabs });
        }
        const serializedGameLinesOdds = JSON.stringify(gameLinesOdds);
        if (serializedGameLinesOdds !== lastGameLinesText) {
            lastGameLinesText = serializedGameLinesOdds;
            chrome.runtime.sendMessage({ type: "REAL_PAGE_ODDS_UPDATE", text: gameLinesOdds });
        }
    };

    // Send initial text immediately
    sendUpdate();

    // Observe DOM changes
    observer = new MutationObserver(sendUpdate);
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
    });
}

// Listen for messages from popup or background
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "START_OBSERVING") {
        startObserving();
    } else if (request.type === "GET_REAL_TEXT") {
        const [text, ufc, mTabs] = extractText();
        const teamName = extractTeamName();
        sendResponse({ text: text, teamName: teamName, ufc: ufc, mTabs: mTabs });
    } else if (request.type === "GET_REAL_POLLS") {
        const pollList = extractPolls();
        sendResponse({ text: pollList });
    } else if (request.type === "GET_REAL_ODDS") {
        sendResponse({ text: extractGameLinesText() });
    } else if (request.type === "GET_REAL_DOTD") {
        sendResponse({ text: extractDOTD() });
    }
    return true; // Keep channel open for async responses
});

window.addEventListener("beforeunload", () => {
    observer?.disconnect();
    observer = null;
});
