let observer = null;
let sendOddsUpdate = null;
let activeTeams = [];
let ufc = false;
let mTabs = [];

// ================== FIND MONEYLINE ==================
function findMoneyline(team, type="Moneyline") {
    return [...document.querySelectorAll(`div[aria-label*="${type}"]`)]
        .filter(div => {
            const label = div.getAttribute("aria-label") || "";
            if (ufc) {
                return label.split(" to win")[0] === team;
            }
            return label.split(", ")[1] === team;
        });
}

// ================== FIND TOTAL ==================
function findTotal(type, total) {
    const spans = document.querySelectorAll("span");

    let ans = "";
    spans.forEach(span => {
        const label = span.textContent || "";
        if (!Number.isNaN(Number(label)) && Number.isFinite(Number(label))) {
            if (Number(label) == total) {
                const totalDiv = span.parentElement?.parentElement?.parentElement?.parentElement.children[1];
                [...totalDiv.children].forEach(div => {
                    const odd = div.getAttribute("aria-label") || "";
                    if (odd.includes(total) && odd.includes(type)) {
                        ans = div.firstChild.textContent || "";
                    }
                });
            }
        }
    });

    if (!ans) {
        const divs = [...document.querySelectorAll(`div[aria-label*="${type}"]`)]
            .filter(div => {
                const label = div.getAttribute("aria-label") || "";
                return label.includes(total);
            });

        const fdDiv = divs[0];
        const fdText = 
            fdDiv?.children[1]?.textContent?.trim() || "";

        return fdText;
    }

    return ans;
}

// ================== FIND SPREAD ==================
function parseSpreadOutcomeLabel(label) {
    const parts = label.split(",").map((part) => part.trim());
    const marketName = parts[0] || "";
    const teamAndLine = parts[1] || "";
    if (!/(spread|puck line|run line)/i.test(marketName)) return null;

    const inlineLine = teamAndLine.match(/^(.*?)\s+([+-]?\d+(?:\.\d+)?)$/);
    const team = inlineLine ? inlineLine[1].trim() : teamAndLine;
    const lineText = inlineLine?.[2]
        || parts.slice(2).find((part) => /^[+-]?\d+(?:\.\d+)?$/.test(part));
    const line = Number(lineText);
    if (!team || !Number.isFinite(line)) return null;

    return { marketName: marketName.toLowerCase(), team, line };
}

function findSpread(team, spread) {
    const expectedLine = Number(spread);
    if (!Number.isFinite(expectedLine)) return [];

    return [...document.querySelectorAll("div[aria-label]")]
        .filter((div) => {
            const outcome = parseSpreadOutcomeLabel(div.getAttribute("aria-label") || "");
            return outcome?.team === team && outcome.line === expectedLine;
        });
}

function findSpreadOutcomes(selectedOutcome, spread) {
    const selectedLabel = selectedOutcome?.getAttribute("aria-label") || "";
    const selected = parseSpreadOutcomeLabel(selectedLabel);
    const expectedLine = Number(spread);
    if (!selected || !Number.isFinite(expectedLine)) return [];

    for (let parent = selectedOutcome.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
        const outcomes = new Map([[selectedLabel, selectedOutcome]]);
        parent.querySelectorAll("div[aria-label]").forEach((outcome) => {
            const label = outcome.getAttribute("aria-label") || "";
            const parsed = parseSpreadOutcomeLabel(label);
            if (
                parsed?.marketName === selected.marketName
                && (parsed.line === expectedLine || parsed.line === -expectedLine)
            ) {
                outcomes.set(label, outcome);
            }
        });

        if (outcomes.size === 2) {
            const lines = [...outcomes.keys()]
                .map((label) => parseSpreadOutcomeLabel(label)?.line);
            if (lines.includes(expectedLine) && lines.includes(-expectedLine)) {
                return Array.from(outcomes.values());
            }
        }
    }

    return [];
}

function findRFI(type) {
    if (type === "YRFI") {
        type = "Over";
    }
    if (type === "NRFI") {
        type = "Under";
    }

    return [...document.querySelectorAll(`div[aria-label*="1st Inning 0.5 Runs, "]`)]
        .filter(div => {
            const label = div.getAttribute("aria-label") || "";
            return label.split(", ")[1].includes(type);
        });
}

function findToAdvance(team) {
    return [...document.querySelectorAll(`div[aria-label*="To Qualify for the Next Round"]`)]
        .filter(div => {
            const label = div.getAttribute("aria-label") || "";
            return label.split(", ")[1] === team;
        });
}

function findMarketOutcomes(selectedOutcome) {
    const selectedLabel = selectedOutcome?.getAttribute("aria-label") || "";
    const marketName = selectedLabel.split(",")[0].trim();
    if (!selectedLabel || !marketName) return [selectedOutcome];

    for (let parent = selectedOutcome.parentElement; parent && parent !== document.body; parent = parent.parentElement) {
        const outcomesByLabel = new Map([[selectedLabel, selectedOutcome]]);
        parent.querySelectorAll("div[aria-label]").forEach((outcome) => {
            const label = outcome.getAttribute("aria-label") || "";
            if (label.split(",")[0].trim() === marketName && !outcomesByLabel.has(label)) {
                outcomesByLabel.set(label, outcome);
            }
        });

        if (outcomesByLabel.size >= 2 && outcomesByLabel.size <= 3) {
            return Array.from(outcomesByLabel.values());
        }
    }

    return [selectedOutcome];
}

function getOutcomeOdds(outcome, spread) {
    const labelOdds = outcome?.getAttribute("aria-label")
        ?.match(/,\s*([+-]\d+(?:\.\d+)?)\s+Odds\s*$/i)?.[1];
    const text = spread
        ? outcome?.children[1]?.textContent?.trim() || outcome?.firstChild?.textContent?.trim() || ""
        : outcome?.querySelector("span")?.textContent?.trim() || "";
    return labelOdds || text.match(/[+-]\d+(?:\.\d+)?/)?.[0] || "";
}

// ================== EXTRACT TEXT ==================
function extractText() {
    if (!activeTeams.length) return ["", ""];

    const result = [];

    for (let i = 0; i < activeTeams.length; i++) {
        const team = activeTeams[i];

        const mTab = mTabs[Math.trunc(i / 2)] || "Game Winner";
        if (mTab === "Game Winner") {
            let divs;
            if (ufc) {
                divs = findMoneyline(team, "to win");
            } else {
                divs = findMoneyline(team);
            }

            const fdDiv = divs[0];
            const fdText =
                fdDiv?.querySelector("span")?.textContent?.trim() || "";
            
            if (!fdText) {
                const divs2 = findToAdvance(team);
                const fdDiv2 = divs2[0];
                const fdText2 = fdDiv2?.querySelector("span")?.textContent?.trim() || "";
                result.push(fdText2 || "");
            } else {
                result.push(fdText || "");
            }
        } else if (mTab === "Total" || "") {
            result.push(findTotal(team[0], team[1]) || "");
        } else if (mTab === "Spread") {
            const divs = findSpread(team[0], team[1]);

            if (!divs) {
                result.push("");
                continue;
            }

            const fdDiv = divs[0];

            if (!fdDiv) {
                result.push("");
                continue;
            }

            if (fdDiv.children[1]) {
                const fdText =
                    fdDiv?.children[1]?.textContent?.trim() || "";
                result.push(fdText || "");
            } else {
                const fdText = fdDiv.firstChild.textContent?.trim() || "";
                result.push(fdText || "");
            }
        } else if (mTab === "Run in 1st inning?") {
            const divs = findRFI(team[0]);
            const fdDiv = divs[0];
            const fdText = fdDiv?.querySelector("span")?.textContent?.trim() || "";
            result.push(fdText || "");
        } else if (mTab === "To Advance") {
            const divs = findToAdvance(team);
            const fdDiv = divs[0];
            const fdText = fdDiv?.querySelector("span")?.textContent?.trim() || "";
            result.push(fdText || "");
        }
    }

    return result;
}

// ================== OBSERVER ==================
function startObserving() {
    if (observer) {
        sendOddsUpdate?.();
        return;
    }

    let lastSerialized = "";

    const sendUpdate = () => {
        const text = extractText();
        const serialized = JSON.stringify(text);

        if (serialized !== lastSerialized) {
            lastSerialized = serialized;
            chrome.runtime.sendMessage({
                type: "TEXT_UPDATE_FD",
                text
            });
        }
    };

    sendOddsUpdate = sendUpdate;
    sendUpdate();

    observer = new MutationObserver(sendUpdate);
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
    });
}

function stopObserving() {
    observer?.disconnect();
    observer = null;
    sendOddsUpdate = null;
}

// ================== MESSAGE LISTENER ==================
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type === "SET_ACTIVE_TEAMS") {
        activeTeams = request.teams || [];
        ufc = request.ufc || false;
        mTabs = request.mTabs || [];
        sendOddsUpdate?.();
        sendResponse({ success: true });
    }

    if (request.type === "START_OBSERVING_FD") {
        startObserving();
        sendResponse({ success: true });
    }

    if (request.type === "STOP_OBSERVING_FD") {
        stopObserving();
    }

    if (request.type === "GET_FD_TEXT") {
        sendResponse({ text: extractText() });
    }

    if (request.type === "GET_FD_ODDS") {
        const team = request.teamName?.trim();
        const market = request.market;
        if (!team || !["spread", "moneyline"].includes(market)) {
            sendResponse({ text: "", market: market || "", error: "Invalid team or odds market" });
            return;
        }
        if (market === "spread" && !request.spread) {
            sendResponse({ text: "", market, error: "Missing spread line" });
            return;
        }

        const mappedTeams = Array.isArray(request.teamNames) && request.teamNames.length
            ? request.teamNames
            : [team];
        for (const fullname of mappedTeams) {
            const selectedOutcome = market === "spread"
                ? findSpread(fullname, request.spread)[0]
                : findMoneyline(fullname)[0];
            if (!selectedOutcome) continue;

            const outcomes = market === "spread"
                ? findSpreadOutcomes(selectedOutcome, request.spread)
                : findMarketOutcomes(selectedOutcome);
            if (market === "spread" && outcomes.length !== 2) {
                console.warn("Could not find both FanDuel spread outcomes:", {
                    team: fullname,
                    spread: request.spread
                });
                continue;
            }

            const fdOdds = outcomes
                .map((outcome) => getOutcomeOdds(outcome, market === "spread"));
            console.log(fdOdds, fullname);
            if (market === "spread" ? fdOdds.length === 2 && fdOdds.every(Boolean) : fdOdds[0]) {
                sendResponse({ text: fdOdds, market });
                return;
            }
        }

        sendResponse({ text: "", market });
    } 

    return true;
});

// ================== CLEANUP ==================
window.addEventListener("beforeunload", () => {
    stopObserving();
});
