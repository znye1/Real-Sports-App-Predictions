// ================== DOM REFERENCES ==================
const tabs = document.querySelectorAll(".tab");
const modes = document.querySelectorAll(".mode");
const calculators = document.querySelectorAll(".view3");

const output1 = document.getElementById("output1");
const odds1   = document.getElementById("odds1");
const ev1     = document.getElementById("ev1");
const team1   = document.getElementById("team1");
const fair1   = document.getElementById("fair1");
const stake1 = document.getElementById("stake1");

const output2 = document.getElementById("output2");
const odds2   = document.getElementById("odds2");
const ev2     = document.getElementById("ev2");
const team2   = document.getElementById("team2");
const fair2   = document.getElementById("fair2");
const stake2 = document.getElementById("stake2");

const output3 = document.getElementById("output3");
const odds3   = document.getElementById("odds3");
const ev3     = document.getElementById("ev3");
const team3   = document.getElementById("team3");
const fair3   = document.getElementById("fair3");
const stake3 = document.getElementById("stake3");

const output4 = document.getElementById("output4");
const odds4   = document.getElementById("odds4");
const ev4     = document.getElementById("ev4");
const team4   = document.getElementById("team4");
const fair4   = document.getElementById("fair4");
const stake4 = document.getElementById("stake4");

const output5 = document.getElementById("output5");
const odds5   = document.getElementById("odds5");
const ev5     = document.getElementById("ev5");
const team5   = document.getElementById("team5");
const fair5   = document.getElementById("fair5");
const stake5 = document.getElementById("stake5");

const output6 = document.getElementById("output6");
const odds6   = document.getElementById("odds6");
const ev6     = document.getElementById("ev6");
const team6   = document.getElementById("team6");
const fair6   = document.getElementById("fair6");
const stake6 = document.getElementById("stake6");

const secondTable = document.getElementById("second-table");
const thirdTable = document.getElementById("third-table");
const secondTableHeader = document.getElementById("second-table-header");
const thirdTableHeader = document.getElementById("third-table-header");

const pollcard = document.getElementById("poll-card");

const twoway_payout = document.getElementById("two-way-payout");
const twowayInputs = document.querySelectorAll(".two-way-input");
const twoway_name1 = document.getElementById("two-way-name1");
const twoway_realodds1 = document.getElementById("two-way-realodds1");
const twoway_sportsbookodds1 = document.getElementById("two-way-sportsbookodds1");
const twoway_name2 = document.getElementById("two-way-name2");
const twoway_realodds2 = document.getElementById("two-way-realodds2");
const twoway_sportsbookodds2 = document.getElementById("two-way-sportsbookodds2");
const twoway_warning = document.getElementById("two-way-warning");
const twoway_result_header = document.getElementById("two-way-result-header");
const twoway_result = document.getElementById("two-way-result");
const twoway_maxbet_header = document.getElementById("two-way-maxbet-header");
const twoway_result_name1 = document.getElementById("two-way-result-name1");
const twoway_name1_zero_ev = document.getElementById("two-way-name1-zero-ev");
const twoway_name1_max_ev = document.getElementById("two-way-name1-max-ev");
const twoway_name1_fair = document.getElementById("two-way-name1-fair");
const twoway_result_name2 = document.getElementById("two-way-result-name2");
const twoway_name2_zero_ev = document.getElementById("two-way-name2-zero-ev");
const twoway_name2_max_ev = document.getElementById("two-way-name2-max-ev");
const twoway_name2_fair = document.getElementById("two-way-name2-fair");

const threeway_payout = document.getElementById("three-way-payout");
const threewayInputs = document.querySelectorAll(".three-way-input");
const threeway_name1 = document.getElementById("three-way-name1");
const threeway_realodds1 = document.getElementById("three-way-realodds1");
const threeway_sportsbookodds1 = document.getElementById("three-way-sportsbookodds1");
const threeway_name2 = document.getElementById("three-way-name2");
const threeway_realodds2 = document.getElementById("three-way-realodds2");
const threeway_sportsbookodds2 = document.getElementById("three-way-sportsbookodds2");
const threeway_name3 = document.getElementById("three-way-name3");
const threeway_realodds3 = document.getElementById("three-way-realodds3");
const threeway_sportsbookodds3 = document.getElementById("three-way-sportsbookodds3");
const threeway_warning = document.getElementById("three-way-warning");
const threeway_result_header = document.getElementById("three-way-result-header");
const threeway_result = document.getElementById("three-way-result");
const threeway_maxbet_header = document.getElementById("three-way-maxbet-header");
const threeway_result_name1 = document.getElementById("three-way-result-name1");
const threeway_name1_zero_ev = document.getElementById("three-way-name1-zero-ev");
const threeway_name1_max_ev = document.getElementById("three-way-name1-max-ev");
const threeway_name1_fair = document.getElementById("three-way-name1-fair");
const threeway_result_name2 = document.getElementById("three-way-result-name2");
const threeway_name2_zero_ev = document.getElementById("three-way-name2-zero-ev");
const threeway_name2_max_ev = document.getElementById("three-way-name2-max-ev");
const threeway_name2_fair = document.getElementById("three-way-name2-fair");
const threeway_result_name3 = document.getElementById("three-way-result-name3");
const threeway_name3_zero_ev = document.getElementById("three-way-name3-zero-ev");
const threeway_name3_max_ev = document.getElementById("three-way-name3-max-ev");
const threeway_name3_fair = document.getElementById("three-way-name3-fair");

const more_calculator = document.getElementById("more-calculator");
const moreCalculatorInputs = document.querySelectorAll(".more-calculator-input");

const dotd_calculate_btn = document.getElementById("dotd-calculate-btn");
const dotd_warning = document.getElementById("dotd-warning");
const dotd_table_body = document.getElementById("dotd-table-body");
const dotd_sort = document.getElementById("dotd-sort");
let dotdRows = [];
let dotdSortMode = "original";
const DOTD_TABLE_VERSION = 2;

function calculateDotdEV(fdFairOdds, realOdds, selected, allSelected) {
    const fairOdds = correctAmericanOdd(String(fdFairOdds || "").trim());
    const offeredOdds = correctAmericanOdd(String(realOdds || "").trim());
    const selectedCount = parseFloat(getDotdSelectedCount(selected));
    if (
        !correctOddsInput(fairOdds)
        || !correctOddsInput(offeredOdds)
        || !Number.isFinite(selectedCount)
    ) return "";

    const fairProb = americanToImpliedProb(parseFloat(fairOdds));
    const sortedSelections = allSelected
        .map((value) => parseFloat(getDotdSelectedCount(value)))
        .filter(Number.isFinite)
        .sort((a, b) => b - a);
    if (!sortedSelections.includes(selectedCount)) return "";
    const rank = sortedSelections.filter((count) => count > selectedCount).length + 1;

    const profitDecimalOdds = parseFloat(americanToDecimal(offeredOdds)) - 1;
    return Math.round((20 * Math.min(rank, 10) + profitDecimalOdds * 100) * fairProb * 100) / 100;
}

function calculateDotdFairOdds(fdOdds) {
    if (!Array.isArray(fdOdds)) return "";
    const odds = fdOdds.map((value) => parseInt(value, 10));
    if (odds.length === 2 && odds.every(Number.isFinite)) {
        return impliedProbToAmerican(worstCaseFairProb(odds[0], odds[1], 0));
    }
    if (odds.length === 3 && odds.every(Number.isFinite)) {
        return impliedProbToAmerican(worstCaseFairProbThreeWay(odds[0], odds[1], odds[2], 0));
    }
    return "";
}

function getDotdSelectedCount(value) {
    const text = String(value ?? "").trim();
    const count = text.match(/\(([\d,.]+)\s*([km]?)\)/i)
        || text.match(/^([\d,.]+)\s*([km]?)$/i);
    if (!count) return "";

    const valueNumber = Number(count[1].replace(/,/g, ""));
    if (!Number.isFinite(valueNumber)) return "";
    const multiplier = count[2].toLowerCase() === "k"
        ? 1000
        : count[2].toLowerCase() === "m" ? 1000000 : 1;
    return String(Math.round(valueNumber * multiplier));
}

function renderDotdTable(rows) {
    dotd_table_body.innerHTML = "";
    dotdRows = rows;
    const allSelected = rows.map((rowValues) => rowValues[2]);
    const displayRows = rows.map((values, index) => ({ values, index }));

    rows.forEach((values) => {
        values[4] = calculateDotdEV(values[3], values[1], values[2], allSelected);
    });
    const validEVs = rows.map((values) => parseFloat(values[4])).filter(Number.isFinite);
    const bestEV = validEVs.length ? Math.max(...validEVs) : null;

    if (dotdSortMode === "selected-desc" || dotdSortMode === "selected-asc") {
        const direction = dotdSortMode === "selected-desc" ? -1 : 1;
        displayRows.sort((a, b) => {
            const selectedA = parseFloat(getDotdSelectedCount(a.values[2]));
            const selectedB = parseFloat(getDotdSelectedCount(b.values[2]));
            if (!Number.isFinite(selectedA)) return Number.isFinite(selectedB) ? 1 : a.index - b.index;
            if (!Number.isFinite(selectedB)) return -1;
            return (selectedA - selectedB) * direction || a.index - b.index;
        });
    } else if (dotdSortMode === "ev-desc" || dotdSortMode === "ev-asc") {
        const direction = dotdSortMode === "ev-desc" ? -1 : 1;
        displayRows.sort((a, b) => {
            const evA = parseFloat(a.values[4]);
            const evB = parseFloat(b.values[4]);
            if (!Number.isFinite(evA)) return Number.isFinite(evB) ? 1 : a.index - b.index;
            if (!Number.isFinite(evB)) return -1;
            return (evA - evB) * direction || a.index - b.index;
        });
    }

    displayRows.forEach(({ values }) => {
        const row = document.createElement("tr");
        values.forEach((value, columnIndex) => {
            const cell = document.createElement("td");
            if (columnIndex === 4 && parseFloat(value) === bestEV) {
                cell.className = "dotd-best-ev";
            }
            if (columnIndex === 2 || columnIndex === 3) {
                const input = document.createElement("input");
                input.type = "text";
                input.className = "dotd-input";
                input.value = columnIndex === 2
                    ? getDotdSelectedCount(value)
                    : value ?? "";
                input.setAttribute("aria-label", columnIndex === 2 ? "Selected" : "FD Fair Odds");
                input.addEventListener("change", () => {
                    values[columnIndex] = input.value.trim();
                    renderDotdTable(rows);
                    chrome.storage.local.set({
                        dotdTableRows: rows,
                        dotdFairOdds: true,
                        dotdTableVersion: DOTD_TABLE_VERSION
                    });
                });
                cell.appendChild(input);
            } else {
                cell.textContent = value;
            }
            row.appendChild(cell);
        });
        dotd_table_body.appendChild(row);
    });
}

dotd_sort.addEventListener("change", () => {
    dotdSortMode = dotd_sort.value;
    chrome.storage.local.set({ dotdSortMode });
    renderDotdTable(dotdRows);
});

chrome.storage.local.get(
    ["dotdTableRows", "dotdFairOdds", "dotdSortMode", "dotdTableVersion"],
    ({ dotdTableRows, dotdFairOdds, dotdSortMode: savedSortMode, dotdTableVersion }) => {
        const validSortModes = ["original", "selected-desc", "selected-asc", "ev-desc", "ev-asc"];
        dotdSortMode = validSortModes.includes(savedSortMode) ? savedSortMode : "original";
        dotd_sort.value = dotdSortMode;
        if (
            dotdFairOdds === true
            && Array.isArray(dotdTableRows)
            && dotdTableVersion === DOTD_TABLE_VERSION
        ) {
            renderDotdTable(dotdTableRows);
        }
    }
);

const pregame = document.getElementById("pregame");
const bankrollInput = document.getElementById("bankroll");
const oddsSourceSelect = document.getElementById("odds-source");
const oddsSourceHeaders = document.querySelectorAll(".odds-source-header");

// ================== STATE ==================
let realTextState = ["", "", "", "", "", ""];
let fdTextState   = ["", "", "", "", "", ""];
let realPageOdds = [];
let realTeamNames = ["", ""];   
let lastValidTeams = ["", ""];
let realPollState = [];
const oddsAnimationPending = Array(6).fill(false);
let ufc = false
let mTabs = [];
let oddsSource = "fd-page";
let oddsSourceInitialized = false;
let realReady = false;
let fdReady = false;
let pollsReady = false;
let realRefreshInProgress = false;
const realRefreshErrors = {};

// ================== STORAGE ==================
chrome.storage.local.get("lastView", ({ lastView }) => {
    switchView(lastView || "predictions", false);
});

chrome.storage.local.get("lastMode", ({ lastMode }) => {
    switchMode(lastMode || "two-way", false);
});

chrome.storage.local.get("lastCalculator", ({ lastCalculator }) => {
    switchCalculator(lastCalculator || "psp", false);
    more_calculator.value = lastCalculator || "psp";
    updatePopup();
});

chrome.storage.local.get(["bankroll"], (res) => {
    if (res.bankroll) bankrollInput.value = res.bankroll;
});

chrome.storage.local.get(["two-way"], (res) => {
    if (res["two-way"] && Array.isArray(res["two-way"])) {
        twoway_payout.value = res["two-way"][0] || "50 (10 payout)";
        twoway_name1.querySelector("input").value = res["two-way"][1] || "";
        twoway_realodds1.querySelector("input").value = res["two-way"][2] || "";
        twoway_sportsbookodds1.querySelector("input").value = res["two-way"][3] || "";
        twoway_name2.querySelector("input").value = res["two-way"][4] || "";
        twoway_realodds2.querySelector("input").value = res["two-way"][5] || "";
        twoway_sportsbookodds2.querySelector("input").value = res["two-way"][6] || "";
        updatePopup();
    }
});

chrome.storage.local.get(["three-way"], (res) => {
    if (res["three-way"] && Array.isArray(res["three-way"])) {
        threeway_payout.value = res["three-way"][0] || "50 (10 payout)";
        threeway_name1.querySelector("input").value = res["three-way"][1] || "";
        threeway_realodds1.querySelector("input").value = res["three-way"][2] || "";
        threeway_sportsbookodds1.querySelector("input").value = res["three-way"][3] || "";
        threeway_name2.querySelector("input").value = res["three-way"][4] || "";
        threeway_realodds2.querySelector("input").value = res["three-way"][5] || "";
        threeway_sportsbookodds2.querySelector("input").value = res["three-way"][6] || "";
        threeway_name3.querySelector("input").value = res["three-way"][7] || "";
        threeway_realodds3.querySelector("input").value = res["three-way"][8] || "";
        threeway_sportsbookodds3.querySelector("input").value = res["three-way"][9] || "";
        updatePopup();
    }
});

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        if (tab.dataset.view) {
            switchView(tab.dataset.view);
        }
    });
});

function getPollOptionOdds(poll, index) {
    const odds = poll[5]?.[index];
    if (typeof odds === "string" && /^[+\-]\d+(?:\.\d+)?$/.test(odds)) {
        return odds;
    }

    const legacyOdds = String(poll[1][index] || "").match(/[+\-\u2212]\s?\d+(?:\.\d+)?$/);
    return legacyOdds
        ? legacyOdds[0].replace(/\s+/g, "").replace("\u2212", "-")
        : "+100";
}

pollcard.addEventListener("click", (e) => {
    const pollEl = e.target.closest(".poll");
    if (!pollEl) return;

    const i = parseInt(pollEl.id);
    const data = realPollState[i];
    if (!data) return;

    if (data[1].some((option) => /^select a player\b/i.test(option.trim()))) {
        switchView("ev-calculator");
        switchMode("more");
        more_calculator.value = "psp2";
        switchCalculator("psp2");
        return;
    }

    if (data[1].length === 2) {
        chrome.storage.local.get(["two-way"], (res) => {

            let payout = "";
            let fdOdd1 = "";
            let fdOdd2 = "";

            if (res["two-way"] && Array.isArray(res["two-way"])) {
                payout = res["two-way"][0];
                fdOdd1 = res["two-way"][3];
                fdOdd2 = res["two-way"][6];
            }

            const values = [];

            values.push(payout ? payout : "50 (10 payout)");

            values.push(data[1][0]);
            values.push(getPollOptionOdds(data, 0));
            values.push(fdOdd1 ? fdOdd1 : "");

            values.push(data[1][1]);
            values.push(getPollOptionOdds(data, 1));
            values.push(fdOdd2 ? fdOdd2 : "");

            chrome.storage.local.set({ "two-way": values }, () => {
                twoway_payout.value = values[0];
                twoway_name1.querySelector("input").value = values[1];
                twoway_realodds1.querySelector("input").value = values[2];
                twoway_sportsbookodds1.querySelector("input").value = values[3];
                twoway_name2.querySelector("input").value = values[4];
                twoway_realodds2.querySelector("input").value = values[5];
                twoway_sportsbookodds2.querySelector("input").value = values[6];

                updatePopup();
                switchView("ev-calculator");
                switchMode("two-way");
            });
        });
    } else {
        chrome.storage.local.get(["three-way"], (res) => {

            let payout = "";
            let fdOdd1 = "";
            let fdOdd2 = "";
            let fdOdd3 = "";

            if (res["three-way"] && Array.isArray(res["three-way"])) {
                payout = res["three-way"][0];
                fdOdd1 = res["three-way"][3];
                fdOdd2 = res["three-way"][6];
                fdOdd3 = res["three-way"][9];
            }

            const values = [];

            values.push(payout ? payout : "50 (10 payout)");

            values.push(data[1][0]);
            values.push(getPollOptionOdds(data, 0));
            values.push(fdOdd1 ? fdOdd1 : "");

            values.push(data[1][1]);
            values.push(getPollOptionOdds(data, 1));
            values.push(fdOdd2 ? fdOdd2 : "");

            values.push(data[1][2]);
            values.push(getPollOptionOdds(data, 2));
            values.push(fdOdd3 ? fdOdd3 : "");

            chrome.storage.local.set({ "three-way": values }, () => {
                threeway_payout.value = values[0];
                threeway_name1.querySelector("input").value = values[1];
                threeway_realodds1.querySelector("input").value = values[2];
                threeway_sportsbookodds1.querySelector("input").value = values[3];
                threeway_name2.querySelector("input").value = values[4];
                threeway_realodds2.querySelector("input").value = values[5];
                threeway_sportsbookodds2.querySelector("input").value = values[6];
                threeway_name3.querySelector("input").value = values[7];
                threeway_realodds3.querySelector("input").value = values[8];
                threeway_sportsbookodds3.querySelector("input").value = values[9];

                updatePopup();
                switchView("ev-calculator");
                switchMode("three-way");
            });
        });
    }
});

modes.forEach(mode => {
    mode.addEventListener("click", () => {
        if (mode.dataset.mode) {
            switchMode(mode.dataset.mode);
        }
    });
});

bankrollInput.addEventListener("input", () => {
    const val = parseFloat(bankrollInput.value);
    if (!isNaN(val)) {
        chrome.storage.local.set({ bankroll: val });
    }
});

twowayInputs.forEach(input => {
    input.addEventListener("input", () => {
        const values = [];
        twowayInputs.forEach(i => {
            values.push(i.value);
        });
        chrome.storage.local.set({ "two-way": values });
        updatePopup();
    });
});

threewayInputs.forEach(input => {
    input.addEventListener("input", () => {
        const values = [];
        threewayInputs.forEach(i => {
            values.push(i.value);
        });
        chrome.storage.local.set({ "three-way": values });
        updatePopup();
    });
});

more_calculator.addEventListener("input", () => {
    const value = more_calculator.value;
    chrome.storage.local.set({ "lastCalculator": value });
    switchCalculator(value);
    updatePopup();
});

oddsSourceSelect.addEventListener("change", () => {
    oddsSource = oddsSourceSelect.value;
    oddsSourceInitialized = true;
    oddsAnimationPending.fill(true);
    chrome.storage.local.set({ oddsSource });
    updateOddsSourceHeaders();
    if (oddsSource === "fd-page") {
        sendTeamsToFanDuel();
    }
    loadOddsSource();
});

dotd_calculate_btn.addEventListener("click", async () => {
    dotdSortMode = "original";
    dotd_sort.value = dotdSortMode;
    chrome.storage.local.set({ dotdSortMode });
    dotd_warning.innerText = "";
    dotd_table_body.innerHTML = "";
    await chrome.storage.local.remove(["dotdTableRows", "dotdFairOdds", "dotdTableVersion"]);
    
    const activeTabs = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
    const realTabs = await chrome.tabs.query({ url: "*://*.realapp.com/*" });
    const activeRealTab = realTabs.find((tab) => tab.id === activeTabs[0]?.id);
    const orderedRealTabs = [
        ...(activeRealTab ? [activeRealTab] : []),
        ...realTabs.filter((tab) => tab.id !== activeRealTab?.id)
    ];
    let realResponse = null;
    let readRealTab = false;

    for (const tab of orderedRealTabs) {
        const candidate = await new Promise((resolve) => {
            chrome.runtime.sendMessage(
                { type: "READ_REAL_DOTD", tabId: tab.id },
                (response) => {
                    if (chrome.runtime.lastError || !response || response.error) {
                        console.warn("Could not read DOTD from RealApp tab:", tab.id);
                        resolve(null);
                        return;
                    }
                    resolve(response);
                }
            );
        });
        if (!candidate) continue;

        readRealTab = true;
        const [candidateNames, candidateOdds, candidateSelected] =
            candidate.text || [[], [], []];
        if (candidateNames?.length || candidateOdds?.length || candidateSelected?.length) {
            realResponse = candidate;
            break;
        }
    }

    if (!realResponse) {
        dotd_warning.innerText = readRealTab
            ? "No matching elements found"
            : "Could not read data from the Real Sports tab";
        return;
    }

    const [teamNames, teamOdds, teamChosen, teamSpreads, teamMarkets] =
        realResponse.text || [[], [], [], [], []];
    console.log(teamNames, teamOdds, teamChosen, teamSpreads, teamMarkets);

    const max = Math.max(
        teamNames?.length || 0,
        teamOdds?.length || 0,
        teamChosen?.length || 0,
        teamSpreads?.length || 0,
        teamMarkets?.length || 0
    );
    const fdTabs = await chrome.tabs.query({ url: "https://sportsbook.fanduel.com/*" });
    let preferredFdTabId = fdTabs.find((tab) => tab.id === activeTabs[0]?.id)?.id ?? null;

    const getFdOdds = async (teamName, spread, market) => {
        if (market === "spread" && !spread) {
            console.warn("DOTD spread outcome is missing its spread line:", teamName);
            return [];
        }

        const aliases = TEAM_MAP[teamName]
            ? Object.values(TEAM_MAP[teamName])
            : [teamName];
        const orderedFdTabs = [
            ...fdTabs.filter((tab) => tab.id === preferredFdTabId),
            ...fdTabs.filter((tab) => tab.id !== preferredFdTabId)
        ];

        for (const tab of orderedFdTabs) {
            if (tab.id === undefined || tab.id === null) continue;
            const response = await new Promise((resolve) => {
                chrome.runtime.sendMessage(
                    {
                        type: "READ_FD_ODDS",
                        tabId: tab.id,
                        teamName,
                        teamNames: aliases,
                        market,
                        spread
                    },
                    (fdResponse) => {
                        if (chrome.runtime.lastError || !fdResponse || fdResponse.error) {
                            console.warn("Could not read DOTD odds from FanDuel tab:", tab.id);
                            resolve(null);
                            return;
                        }
                        resolve(fdResponse);
                    }
                );
            });
            if (!response) continue;
            if (response.market !== market) {
                console.warn("FanDuel returned the wrong DOTD market:", {
                    expected: market,
                    received: response.market,
                    teamName,
                    spread
                });
                continue;
            }

            const odds = Array.isArray(response.text)
                ? response.text
                : response.text ? [response.text] : [];
            const foundMarket = market === "spread"
                ? odds.length === 2 && odds.every(Boolean)
                : Boolean(odds[0]);
            if (foundMarket) {
                preferredFdTabId = tab.id;
                return odds;
            }
        }

        console.warn("No matching FanDuel DOTD market found:", { teamName, spread, market });
        return [];
    };

    const rows = [];
    for (let i = 0; i < max; i++) {
        const spread = teamSpreads?.[i] ?? "";
        const market = teamMarkets?.[i] === "spread" || spread
            ? "spread"
            : "moneyline";
        const fdOdds = calculateDotdFairOdds(
            await getFdOdds(teamNames?.[i] ?? "", spread, market)
        );
        const realOdds = spread ? "+100" : (teamOdds?.[i] ?? "");
        rows.push([
            [teamNames?.[i], spread].filter(Boolean).join(" "),
            realOdds,
            teamChosen?.[i] ?? "",
            fdOdds,
            ""
        ]);
    }

    renderDotdTable(rows);
    chrome.storage.local.set({
        dotdTableRows: rows,
        dotdFairOdds: true,
        dotdTableVersion: DOTD_TABLE_VERSION
    });
});

import { TEAM_MAP } from "./team_map.js";

// ================== HELPERS ==================
function switchView(targetId, save = true) {
    const current = document.querySelector(".view.active");
    const target = document.getElementById(targetId);

    if (current === target) return;

    if (current) {
        current.classList.remove("active");
    }

    // Activate target
    target.classList.add("active");

    // Update tabs
    tabs.forEach(t => t.classList.toggle("active", t.dataset.view === targetId));

    // Save state
    if (save) {
        chrome.storage.local.set({ lastView: targetId });
    }
}

function switchMode(targetId, save = true) {
    const current = document.querySelector(".view2.active");
    const target = document.getElementById(targetId);

    if (current === target) return;

    if (current) {
        current.classList.remove("active");
    }

    // Activate target
    target.classList.add("active");

    // Update tabs
    modes.forEach(t => t.classList.toggle("active", t.dataset.mode === targetId));

    // Save state
    if (save) {
        chrome.storage.local.set({ lastMode: targetId });
    }
}

function switchCalculator(targetId, save = true) {
    const current = document.querySelector(".view3.active");
    const target = document.getElementById(targetId);

    if (current === target) return;

    if (current) {
        current.classList.remove("active");
    }

    // Activate target
    target.classList.add("active");

    // Update tabs
    calculators.forEach(t => t.classList.toggle("active", t.dataset.calculator === targetId));

    // Save state
    if (save) {
        chrome.storage.local.set({ lastCalculator: targetId });
    }
}

function normalizeTeamName(raw, teamName) {
    const aliases = TEAM_MAP[raw?.trim().toUpperCase()];
    if (!aliases || !teamName) return null;

    const normalize = (name) => name.trim().toLowerCase().replace(/\s+/g, " ");
    const normalizedName = normalize(teamName);
    const matches = Object.entries(aliases)
        .filter(([alias, fullName]) => {
            const normalizedAlias = normalize(alias);
            const normalizedFullName = normalize(fullName);
            return normalizedName === normalizedAlias
                || normalizedName === normalizedFullName
                || normalizedFullName.endsWith(` ${normalizedName}`)
                || normalizedName.endsWith(` ${normalizedAlias}`);
        })
        .map(([, fullName]) => fullName);
    const uniqueMatches = [...new Set(matches)];

    return uniqueMatches.length === 1 ? uniqueMatches[0] : null;
}

function sendTeamsToFanDuel(tabId) {
    if (!oddsSourceInitialized || oddsSource !== "fd-page") return Promise.resolve(false);

    if (realTeamNames[0] && realTeamNames[1]) {
        lastValidTeams = [...realTeamNames];
    };

    if (!lastValidTeams[0] || !lastValidTeams[1]) return Promise.resolve(false);

    const raw1 = realTextState[0]?.split("\n")[0];
    const raw2 = realTextState[1]?.split("\n")[0];
    if (!raw1 || !raw2) return Promise.resolve(false);

    const teamName1 = (realTeamNames[0] || lastValidTeams[0]).split("\n")[0];
    const teamName2 = (realTeamNames[1] || lastValidTeams[1]).split("\n")[0];

    let teamA = teamName1;
    let teamB = teamName2;

    if (!ufc) {
        teamA = normalizeTeamName(raw1, teamName1);
        teamB = normalizeTeamName(raw2, teamName2);
    }
    
    if (!teamA || !teamB) {
        console.warn("Could not match RealApp teams to FanDuel:", {
            raw: [raw1, raw2],
            names: [teamName1, teamName2]
        });
        return Promise.resolve(false);
    }

    const teams = [teamA, teamB];
    for (const index of [2, 4]) {
        if (!realTextState[index] || !realTextState[index + 1]) break;

        const rawA = realTextState[index].split("\n")[0].trim().split(/\s+/);
        const rawB = realTextState[index + 1].split("\n")[0].trim().split(/\s+/);
        let marketTeamA = [rawA[0], rawA[1]];
        let marketTeamB = [rawB[0], rawB[1]];

        if (mTabs[Math.floor(index / 2)] === "Spread") {
            marketTeamA = [teamA, rawA[1]];
            marketTeamB = [teamB, rawB[1]];
        }

        teams.push(marketTeamA, marketTeamB);
    }

    const message = {
        type: "SET_ACTIVE_TEAMS",
        teams,
        ufc,
        mTabs
    };

    return new Promise((resolve) => {
        const sendToTab = (targetTabId) => {
            chrome.tabs.sendMessage(targetTabId, message, () => {
                if (chrome.runtime.lastError) {
                    console.error("Could not set active FanDuel teams:", chrome.runtime.lastError.message);
                    resolve(false);
                    return;
                }
                resolve(true);
            });
        };

        if (tabId !== undefined && tabId !== null) {
            sendToTab(tabId);
            return;
        }

        chrome.tabs.query({ url: "https://sportsbook.fanduel.com/*" }, (tabs) => {
            if (chrome.runtime.lastError) {
                console.error("Could not find FanDuel tabs:", chrome.runtime.lastError.message);
                resolve(false);
                return;
            }
            if (!tabs?.length) {
                resolve(false);
                return;
            }
            sendToTab(tabs[0].id);
        });
    });
}

function isValidTeamName(str) {
    if (!str) return false;
    if (/^\d+(\.\d+)?%?$/.test(str.trim())) return false;
    return true;
}

function parseRealProb(text) {
    const raw = parseFloat(text?.match(/\d+\.?\d*/)?.[0]);
    if (isNaN(raw)) return null;
    return Math.min(raw / 100, 0.999);
}

function americanToImpliedProb(odds) {
    return odds > 0
        ? 100 / (odds + 100)
        : Math.abs(odds) / (Math.abs(odds) + 100);
}

function impliedProbToAmerican(p) {
    if (p <= 0 || p >= 1) return "";
    const dec = 1 / p;
    return dec >= 2
        ? "+" + Math.round((dec - 1) * 100)
        : "" + Math.round(-100 / (dec - 1));
}

function americanToDecimal(odds) {
    if (odds.startsWith("+")) {
        odds = odds.substring(1);
        return 1 + (odds/100);
    } else {
        odds = parseInt(odds);
        const value = 1 - (100 / odds);
        if ((value * 10) % 1 == 0) {
            return parseInt(value);
        } else {
            return value.toFixed(3);
        }
    }
}

function devigMultiplicative(p1, p2) {
    const sum = p1 + p2;
    return [p1 / sum, p2 / sum];
}

function devigAdditive(p1, p2) {
    const vig = p1 + p2 - 1;
    return [p1 - vig / 2, p2 - vig / 2];
}

function devigPower(p1, p2, iters = 1000) {
    let lo = 0, hi = 5;
    for (let i = 0; i < iters; i++) {
        const mid = (lo + hi) / 2;
        const sum = Math.pow(p1, mid) + Math.pow(p2, mid);
        sum > 1 ? (lo = mid) : (hi = mid);
    }
    const k = (lo + hi) / 2;
    return [Math.pow(p1, k), Math.pow(p2, k)];
}

function worstCaseFairProb(oddsA, oddsB, idx) {
    const pA = americanToImpliedProb(oddsA);
    const pB = americanToImpliedProb(oddsB);

    return Math.min(
        ...[
            devigMultiplicative(pA, pB),
            devigAdditive(pA, pB),
            devigPower(pA, pB)
        ].map(([a, b]) => Math.min(Math.max(idx === 0 ? a : b, 0), 0.999))
    );
}

function devigMultiplicativeThreeWay(p1, p2, p3) {
    const sum = p1 + p2 + p3;
    return [p1 / sum, p2 / sum, p3 / sum];
}

function devigAdditiveThreeWay(p1, p2, p3) {
    const vig = p1 + p2 + p3 - 1;
    return [p1 - vig / 3, p2 - vig / 3, p3 - vig / 3];
}

function devigPowerThreeWay(p1, p2, p3, iters = 1000) {
    let lo = 0, hi = 5;
    for (let i = 0; i < iters; i++) {
        const mid = (lo + hi) / 2;
        const sum = Math.pow(p1, mid) + Math.pow(p2, mid) + Math.pow(p3, mid);
        sum > 1 ? (lo = mid) : (hi = mid);
    }
    const k = (lo + hi) / 2;
    return [Math.pow(p1, k), Math.pow(p2, k), Math.pow(p3, k)];
}

function devigShinThreeWay(p1, p2, p3, iters = 1000, tolerance = 1e-6) {
    let impliedProbabilities = [p1, p2, p3];
    const n = impliedProbabilities.length;
    const sumZ = impliedProbabilities.reduce((sum, z) => sum + z, 0);
    
    // If the market has no vig or invalid inputs, return normalized values as a fallback
    if (sumZ <= 1.0 || n === 0) {
        return impliedProbabilities.map(z => sumZ === 0 ? 0 : z / sumZ);
    }

    // Initial guess for the insider fraction epsilon
    let epsilon = 0.05; 

    for (let iter = 0; iter < iters; iter++) {
        let f = 0.0;
        let df = 0.0;

        for (const z of impliedProbabilities) {
            const sqrtTerm = Math.sqrt(epsilon * epsilon + 4 * (1 - epsilon) * (z * z) / sumZ);
            
            // Value of the function f(epsilon) = sum(p_i)
            f += (sqrtTerm - epsilon) / (2 * (1 - epsilon));

            // Derivative of the component with respect to epsilon
            const dSqrt = (2 * epsilon - 4 * (z * z) / sumZ) / (2 * sqrtTerm);
            const numerator = dSqrt - 1;
            const denominator = 2 * (1 - epsilon);
            const componentDeriv = (numerator * denominator + 2 * (sqrtTerm - epsilon)) / (denominator * denominator);
            
            df += componentDeriv;
        }

        // Target sum of true probabilities is 1.0
        const fValue = f - 1.0;

        // Check for convergence
        if (Math.abs(fValue) < tolerance) {
            break;
        }

        // Newton-Raphson step update
        if (Math.abs(df) > 1e-12) {
            epsilon = epsilon - fValue / df;
        } else {
            break; // Avoid division by zero if derivative flattens
        }

        // Bounds guardrails to keep epsilon physically meaningful
        if (epsilon < 0) epsilon = 1e-6;
        if (epsilon >= 1) epsilon = 1 - 1e-6;
    }

    // Reconstruct the true probabilities using the optimized epsilon
    let trueProbabilities = [];
    let trueSum = 0.0;
    
    for (let i = 0; i < n; i++) {
        const z = impliedProbabilities[i];
        const sqrtTerm = Math.sqrt(epsilon * epsilon + 4 * (1 - epsilon) * (z * z) / sumZ);
        const p = (sqrtTerm - epsilon) / (2 * (1 - epsilon));
        trueProbabilities.push(p);
        trueSum += p;
    }

    // Final normalization adjustment to handle minor floating-point errors
    return trueProbabilities.map(p => p / trueSum);
}

function worstCaseFairProbThreeWay(oddsA, oddsB, oddsC, idx) {
    const pA = americanToImpliedProb(oddsA);
    const pB = americanToImpliedProb(oddsB);
    const pC = americanToImpliedProb(oddsC);
    return Math.min(
        ...[
            devigMultiplicativeThreeWay(pA, pB, pC),
            devigAdditiveThreeWay(pA, pB, pC),
            devigPowerThreeWay(pA, pB, pC),
            devigShinThreeWay(pA, pB, pC)
        ].map(([a, b, c]) => Math.min(Math.max(idx === 0 ? a : idx === 1 ? b : c, 0), 0.999))
    );
}

function calculateEV(pFair, pReal) {
    return (pFair / (pReal) - 1) * 100;
}

function kellyFraction(p, odds, kellyFactor = 0.5) {
    let b = 1 / odds - 1;

    const q = 1 - p;
    const f = (b * p - q) / b;

    if (f <= 0) return 0;
    return f * kellyFactor; // half-Kelly by default
}

function calculateStake(bankroll, kellyFraction) {
    if (!bankroll || bankroll <= 0) return 0;
    return bankroll * kellyFraction;
}

function animateValue(el, className = "update") {
    const span = el.querySelector("span");
    if (!span) return;
    span.classList.add(className);
    setTimeout(() => {
        span.classList.remove(className);
    }, 300);
}

function setAnimatedText(el, value, force = false) {
    const text = value ?? "";
    if (el.textContent === text && !force) return;

    const span = document.createElement("span");
    span.className = "live-text-update";
    span.textContent = text;
    el.replaceChildren(span);
}

function setOddsText(el, value, index) {
    setAnimatedText(el, value || "Locked", oddsAnimationPending[index] && !!value);
    if (value) oddsAnimationPending[index] = false;
}

function animateStake(stakeEl) {
    const span = stakeEl.querySelector(".stake-animate");
    if (!span) return;

    // Trigger animation
    span.classList.add("update");

    // Remove class after animation duration
    setTimeout(() => {
        span.classList.remove("update");
    }, 300); // duration matches CSS transition
}

function correctOddsInput(str) {
    let cleaned = str.trim();
    if (str.startsWith("+") || str.startsWith("-")) {
        if (str.length === 1) return false;
        cleaned = str.substring(1);
    }

    if (!cleaned) return false;
    if (!/^\d+(\.\d+)?$/.test(cleaned)) return false;

    return Number(cleaned) >= 100;
}

function correctAmericanOdd(odd) {
    if (!(odd.startsWith("+") || odd.startsWith("-"))) odd = "+" + odd;
    return odd;
}

function calculateKarmaEV(pFair, pReal, karma) {
    const gain = Math.ceil(karma * (pReal - 1));
    const ev = (pFair * gain) - ((1 - pFair) * karma);
    return ev.toFixed(2);
}

function calculateZeroKarmaEV(pFair, pReal, payout) {
    const gain = Math.ceil(payout * (pReal*10 - 10) / 10);
    const ev = pFair * gain;
    return ev.toFixed(2);
}

function updateOddsSourceHeaders() {
    const label = oddsSource === "real-page" ? "Real" : "FD";
    oddsSourceHeaders.forEach((header) => {
        header.innerText = label;
    });
}

function normalizeTeamForOdds(team) {
    const normalized = team.trim().toLowerCase();
    for (const [abbreviation, aliases] of Object.entries(TEAM_MAP)) {
        const names = [abbreviation, ...Object.keys(aliases), ...Object.values(aliases)];
        if (names.some((name) => name.trim().toLowerCase() === normalized)) {
            return abbreviation.toLowerCase();
        }
    }
    return normalized;
}

function parseGameLineSelection(label, market) {
    const normalized = label.replace(/\u2212/g, "-").trim();

    if (market === "spread") {
        const match = normalized.match(/^(.+?)\s+([+-]\d+(?:\.\d+)?)$/);
        if (!match) return null;
        return {
            team: normalizeTeamForOdds(match[1]),
            line: Number(match[2])
        };
    }

    if (market === "total") {
        const match = normalized.match(/^(O|OVER|U|UNDER)\s+(\d+(?:\.\d+)?)$/i);
        if (!match) return null;
        return {
            side: match[1].toUpperCase() === "O" || match[1].toUpperCase() === "OVER" ? "over" : "under",
            line: Number(match[2])
        };
    }

    return market === "moneyline" ? { team: normalizeTeamForOdds(normalized) } : null;
}

function parseAmericanOdds(text) {
    const normalized = text?.replace(/\u2212/g, "-").replace(/[^\d-+]/g, "");
    return parseInt(normalized, 10) || 0;
}

function getRealPageOddsForPredictions() {
    if (!Array.isArray(realPageOdds)) return Array(6).fill("");

    return realTextState.map((prediction, index) => {
        const marketTab = mTabs[Math.floor(index / 2)] || "Game Winner";
        const market = marketTab === "Game Winner" ? "moneyline"
            : marketTab === "Spread" ? "spread"
            : marketTab === "Total" ? "total"
            : null;
        if (!market || !prediction) return "";

        const predictionLabel = prediction.split("\n")[0].trim();
        const target = parseGameLineSelection(predictionLabel, market);
        if (!target) return "";

        const matchedOutcome = realPageOdds.find((outcome) => {
            if (!outcome || typeof outcome.label !== "string" || typeof outcome.odds !== "string") return false;
            const candidate = parseGameLineSelection(outcome.label, market);
            if (!candidate) return false;

            if (market === "total") {
                return candidate.side === target.side && candidate.line === target.line;
            }
            if (market === "spread") {
                return candidate.team === target.team && candidate.line === target.line;
            }
            return candidate.team === target.team;
        });

        return matchedOutcome?.odds || "";
    });
}

// ================== RENDER ==================
function updatePopup() {
    if (!realTextState[0]) {
        secondTable?.classList.remove("active");
        thirdTable?.classList.remove("active");
        updatePolls();
        updateEVCalculator();
        return;
    }

    const bankroll = parseFloat(bankrollInput.value) || 0;
    const oddsTextState = oddsSource === "real-page"
        ? getRealPageOddsForPredictions()
        : fdTextState;

    const t1 = realTextState[0]?.split("\n")[0]?.trim();
    const t2 = realTextState[1]?.split("\n")[0]?.trim();

    team1.innerText = isValidTeamName(t1) ? t1 : "-";
    team2.innerText = isValidTeamName(t2) ? t2 : "-";

    const realProb1 = parseRealProb(realTextState[0]);
    const realProb2 = parseRealProb(realTextState[1]);

    setAnimatedText(output1, realProb1 ? `${(realProb1 * 100).toFixed(0)}%` : "");
    setAnimatedText(output2, realProb2 ? `${(realProb2 * 100).toFixed(0)}%` : "");

    const fdOdds1 = parseAmericanOdds(oddsTextState[0]);
    const fdOdds2 = parseAmericanOdds(oddsTextState[1]);

    setOddsText(odds1, oddsTextState[0], 0);
    setOddsText(odds2, oddsTextState[1], 1);

    if (!fdOdds1 || !fdOdds2 || !realProb1 || !realProb2) {
        ev1.innerText = "-";
        ev2.innerText = "-";
        fair1.innerText = "-";
        fair2.innerText = "-";
        stake1.innerText = "-";
        stake2.innerText = "-";
        pregame.innerText = "";
    } else {
        const pFair1 = worstCaseFairProb(fdOdds1, fdOdds2, 0);
        const pFair2 = worstCaseFairProb(fdOdds1, fdOdds2, 1);

        const evVal1 = calculateEV(pFair1, realProb1+0.01);
        const evVal2 = calculateEV(pFair2, realProb2+0.01);

        ev1.innerHTML = `<span class="ev-animate ${evVal1 >= 0 ? "ev-positive" : "ev-negative"}">${evVal1.toFixed(1)}%</span>`;
        ev2.innerHTML = `<span class="ev-animate ${evVal2 >= 0 ? "ev-positive" : "ev-negative"}">${evVal2.toFixed(1)}%</span>`;

        fair1.innerHTML = `${impliedProbToAmerican(pFair1)}\n(${(pFair1 * 100).toFixed(1)}%)`;
        fair2.innerHTML = `${impliedProbToAmerican(pFair2)}\n(${(pFair2 * 100).toFixed(1)}%)`;

        pregame.innerText = `Pregame EV:\n${team1.innerText} @ ${Math.floor(pFair1 * 100)-1}% or lower, ${team2.innerText} @ ${Math.floor(pFair2 * 100)-1}% or lower`;

        const kellyVal1 = kellyFraction(pFair1, realProb1+0.01);
        const kellyVal2 = kellyFraction(pFair2, realProb2+0.01);

        const stakeVal1 = calculateStake(bankroll, kellyVal1);
        const stakeVal2 = calculateStake(bankroll, kellyVal2);

        stake1.innerHTML = `<span class="stake-animate">${stakeVal1 > 0 ? `$${stakeVal1.toFixed(2)}` : "-"}</span>`;
        stake2.innerHTML = `<span class="stake-animate">${stakeVal2 > 0 ? `$${stakeVal2.toFixed(2)}` : "-"}</span>`;

        animateValue(ev1);
        animateValue(ev2);
        animateStake(stake1);
        animateStake(stake2);
    }

    if (realTextState[2] && realTextState[3]) {
        secondTable.classList.add("active");

        if (mTabs[1] === "Spread") {
            secondTableHeader.innerText = "Spread";
        } else if (mTabs[1] === "Total") {
            secondTableHeader.innerText = "Total";
        } else if (mTabs[1] === "Run in 1st inning?") {
            secondTableHeader.innerText = "RFI";
        }

        const t3 = realTextState[2]?.split("\n")[0]?.trim();
        const t4 = realTextState[3]?.split("\n")[0]?.trim();

        team3.innerText = isValidTeamName(t3) ? t3 : "-";
        team4.innerText = isValidTeamName(t4) ? t4 : "-";

        const realProb3 = parseRealProb(realTextState[2]?.split("\n")[1]?.trim());
        const realProb4 = parseRealProb(realTextState[3]?.split("\n")[1]?.trim());

        setAnimatedText(output3, realProb3 ? `${(realProb3 * 100).toFixed(0)}%` : "");
        setAnimatedText(output4, realProb4 ? `${(realProb4 * 100).toFixed(0)}%` : "");

        const fdOdds3 = parseAmericanOdds(oddsTextState[2]);
        const fdOdds4 = parseAmericanOdds(oddsTextState[3]);

        setOddsText(odds3, oddsTextState[2], 2);
        setOddsText(odds4, oddsTextState[3], 3);

        if (!fdOdds3 || !fdOdds4 || !realProb3 || !realProb4) {
            ev3.innerText = "-";
            ev4.innerText = "-";
            fair3.innerText = "-";
            fair4.innerText = "-";
            stake3.innerText = "-";
            stake4.innerText = "-";
        } else {
            const pFair3 = worstCaseFairProb(fdOdds3, fdOdds4, 0);
            const pFair4 = worstCaseFairProb(fdOdds3, fdOdds4, 1);

            const evVal3 = calculateEV(pFair3, realProb3+0.01);
            const evVal4 = calculateEV(pFair4, realProb4+0.01);

            ev3.innerHTML = `<span class="ev-animate ${evVal3 >= 0 ? "ev-positive" : "ev-negative"}">${evVal3.toFixed(1)}%</span>`;
            ev4.innerHTML = `<span class="ev-animate ${evVal4 >= 0 ? "ev-positive" : "ev-negative"}">${evVal4.toFixed(1)}%</span>`;

            fair3.innerHTML = `${impliedProbToAmerican(pFair3)}\n(${(pFair3 * 100).toFixed(1)}%)`;
            fair4.innerHTML = `${impliedProbToAmerican(pFair4)}\n(${(pFair4 * 100).toFixed(1)}%)`;

            pregame.innerText += `\n${team3.innerText} @ ${Math.floor(pFair3 * 100)-1}% or lower, ${team4.innerText} @ ${Math.floor(pFair4 * 100)-1}% or lower`;

            const kellyVal3 = kellyFraction(pFair3, realProb3+0.01);
            const kellyVal4 = kellyFraction(pFair4, realProb4+0.01);

            const stakeVal3 = calculateStake(bankroll, kellyVal3);
            const stakeVal4 = calculateStake(bankroll, kellyVal4);

            stake3.innerHTML = `<span class="stake-animate">${stakeVal3 > 0 ? `$${stakeVal3.toFixed(2)}` : "-"}</span>`;
            stake4.innerHTML = `<span class="stake-animate">${stakeVal4 > 0 ? `$${stakeVal4.toFixed(2)}` : "-"}</span>`;

            animateValue(ev3);
            animateValue(ev4);
            animateStake(stake3);
            animateStake(stake4);
        }
    } else {
        secondTable.classList.remove("active");
    }

    if (realTextState[4] && realTextState[5]) {
        thirdTable.classList.add("active");

        if (mTabs[2] === "Spread") {
            thirdTableHeader.innerText = "Spread";
        } else if (mTabs[2] === "Total") {
            thirdTableHeader.innerText = "Total";
        } else if (mTabs[2] === "Run in 1st inning?") {
            thirdTableHeader.innerText = "RFI";
        }

        const t5 = realTextState[4]?.split("\n")[0]?.trim();
        const t6 = realTextState[5]?.split("\n")[0]?.trim();

        team5.innerText = isValidTeamName(t5) ? t5 : "-";
        team6.innerText = isValidTeamName(t6) ? t6 : "-";

        const realProb5 = parseRealProb(realTextState[4]?.split("\n")[1]?.trim());
        const realProb6 = parseRealProb(realTextState[5]?.split("\n")[1]?.trim());

        setAnimatedText(output5, realProb5 ? `${(realProb5 * 100).toFixed(0)}%` : "");
        setAnimatedText(output6, realProb6 ? `${(realProb6 * 100).toFixed(0)}%` : "");

        const fdOdds5 = parseAmericanOdds(oddsTextState[4]);
        const fdOdds6 = parseAmericanOdds(oddsTextState[5]);

        setOddsText(odds5, oddsTextState[4], 4);
        setOddsText(odds6, oddsTextState[5], 5);

        if (!fdOdds5 || !fdOdds6 || !realProb5 || !realProb6) {
            ev5.innerText = "-";
            ev6.innerText = "-";
            fair5.innerText = "-";
            fair6.innerText = "-";
            stake5.innerText = "-";
            stake6.innerText = "-";
        } else {
            const pFair5 = worstCaseFairProb(fdOdds5, fdOdds6, 0);
            const pFair6 = worstCaseFairProb(fdOdds5, fdOdds6, 1);

            const evVal5 = calculateEV(pFair5, realProb5+0.01);
            const evVal6 = calculateEV(pFair6, realProb6+0.01);

            ev5.innerHTML = `<span class="ev-animate ${evVal5 >= 0 ? "ev-positive" : "ev-negative"}">${evVal5.toFixed(1)}%</span>`;
            ev6.innerHTML = `<span class="ev-animate ${evVal6 >= 0 ? "ev-positive" : "ev-negative"}">${evVal6.toFixed(1)}%</span>`;

            fair5.innerHTML = `${impliedProbToAmerican(pFair5)}\n(${(pFair5 * 100).toFixed(1)}%)`;
            fair6.innerHTML = `${impliedProbToAmerican(pFair6)}\n(${(pFair6 * 100).toFixed(1)}%)`;

            pregame.innerText += `\n${team5.innerText} @ ${Math.floor(pFair5 * 100)-1}% or lower, ${team6.innerText} @ ${Math.floor(pFair6 * 100)-1}% or lower`;

            const kellyVal5 = kellyFraction(pFair5, realProb5+0.01);
            const kellyVal6 = kellyFraction(pFair6, realProb6+0.01);

            const stakeVal5 = calculateStake(bankroll, kellyVal5);
            const stakeVal6 = calculateStake(bankroll, kellyVal6);

            stake5.innerHTML = `<span class="stake-animate">${stakeVal5 > 0 ? `$${stakeVal5.toFixed(2)}` : "-"}</span>`;
            stake6.innerHTML = `<span class="stake-animate">${stakeVal6 > 0 ? `$${stakeVal6.toFixed(2)}` : "-"}</span>`;

            animateValue(ev5);
            animateValue(ev6);
            animateStake(stake5);
            animateStake(stake6);
        }
    } else {
        thirdTable.classList.remove("active");
    }

    updatePolls();
    updateEVCalculator();
}

function updatePolls() {
    let polls = "";
    let totalFilled = 0;
    let i = 0;
    const openPolls = Array.isArray(realPollState)
        ? realPollState.filter((poll) => !/\bclosed\b/i.test(String(poll?.[4] || "")))
        : [];

    openPolls.forEach(poll => {
        const [name, options, chosen, bets, status, odds] = poll;

        let isFilled = false;
        const optionsHTML = options.map((opt, i) => {
            const isChosen = chosen[i];
            const bet = bets[i];
            if (isChosen) isFilled = true;

            return `
                <span class="option ${isChosen ? "chosen" : ""}">
                    <span class="option-text">${opt}</span>
                    <span class="option-odds">${odds?.[i] || "+100"}</span>
                    ${isChosen && bet !== -1 ? `<span class="bet">${bet}</span>` : ""}
                </span>
            `;
        }).join("");

        polls += `
            <div class="poll" id="${i}">
                <strong>${name}</strong>

                <div class="poll-options">
                    ${optionsHTML}
                </div>

                <div class="poll-status">${status}</div>
            </div>
        `;

        if (isFilled) totalFilled += 1;
        i++;
    });

    pollcard.innerHTML = polls
    ? ` 
        <div class="poll-summary">
            <span class="summary-label">Total Polls Filled</span>
            <span class="summary-count">
                ${totalFilled}<span class="summary-total">/${openPolls.length}</span>
            </span>
        </div>
        ${polls}
      `
    : "No current polls open";
}

function updateEVCalculator() {
    twoway_result_header.classList.remove("active");
    twoway_result.classList.remove("active");

    if (!twoway_name1.querySelector("input").value || !twoway_name2.querySelector("input").value) {
        twoway_warning.innerText = "Enter a team name";
        return;
    }

    if (!twoway_sportsbookodds1.querySelector("input").value || !twoway_sportsbookodds2.querySelector("input").value) {
        twoway_warning.innerText = "Enter a sportsbook odd";
        return;
    }

    let realOdd1 = twoway_realodds1.querySelector("input").value;
    let realOdd2 = twoway_realodds2.querySelector("input").value;
    let bookOdd1 = twoway_sportsbookodds1.querySelector("input").value;
    let bookOdd2 = twoway_sportsbookodds2.querySelector("input").value;

    if (!realOdd1) {
        realOdd1 = "+100";
    }
    if (!realOdd2) {
        realOdd2 = "+100";
    }

    if (!correctOddsInput(realOdd1) || !correctOddsInput(realOdd2)) {
        twoway_warning.innerText = "Incorrect real odds format";
        return;
    }

    if (!correctOddsInput(bookOdd1) || !correctOddsInput(bookOdd2)) {
        twoway_warning.innerText = "Incorrect sportsbook odds format";
        return;
    }

    twoway_warning.innerText = "";
    twoway_result_header.classList.add("active");
    twoway_result.classList.add("active");

    realOdd1 = correctAmericanOdd(realOdd1);
    realOdd2 = correctAmericanOdd(realOdd2);
    bookOdd1 = correctAmericanOdd(bookOdd1);
    bookOdd2 = correctAmericanOdd(bookOdd2);

    let pReal1 = americanToDecimal(realOdd1);
    let pReal2 = americanToDecimal(realOdd2);

    let pFair1 = worstCaseFairProb(parseInt(bookOdd1), parseInt(bookOdd2), 0);
    let pFair2 = worstCaseFairProb(parseInt(bookOdd1), parseInt(bookOdd2), 1);

    let bet = twoway_payout.value;
    let maxKarma = 0, payout = 0;
    if (bet === "50 (5 payout)") {
        maxKarma = 50;
        payout = 5;
    } else if (bet === "50 (10 payout)") {
        maxKarma = 50;
        payout = 10;
    } else if (bet === "100 (5 payout)") {
        maxKarma = 100;
        payout = 5;
    } else if (bet === "100 (10 payout)") {
        maxKarma = 100;
        payout = 10;
    } else if (bet === "200") {
        maxKarma = 200;
        payout = 10;
    } else if (bet === "300") {
        maxKarma = 300;
        payout = 10;
    }

    let zeroKarmaEv1 = calculateZeroKarmaEV(pFair1, pReal1, payout);
    let ev1 = calculateKarmaEV(pFair1, pReal1, maxKarma);
    let zeroKarmaEv2 = calculateZeroKarmaEV(pFair2, pReal2, payout);
    let ev2 = calculateKarmaEV(pFair2, pReal2, maxKarma);

    twoway_maxbet_header.innerText = `${maxKarma} Bet EV`;

    twoway_result_name1.innerText = twoway_name1.querySelector("input").value;
    twoway_name1_zero_ev.innerText = zeroKarmaEv1;
    twoway_name1_max_ev.innerText = ev1;
    twoway_name1_fair.innerText = impliedProbToAmerican(pFair1);
    twoway_result_name2.innerText = twoway_name2.querySelector("input").value;
    twoway_name2_zero_ev.innerText = zeroKarmaEv2;
    twoway_name2_max_ev.innerText = ev2;
    twoway_name2_fair.innerText = impliedProbToAmerican(pFair2);

    let maxEv = Math.max(ev1, ev2, zeroKarmaEv1, zeroKarmaEv2);

    if (zeroKarmaEv1 == maxEv) {
        twoway_name1_zero_ev.classList.add("best-ev");
    } else {
        twoway_name1_zero_ev.classList.remove("best-ev");
    }
    if (ev1 == maxEv) {
        twoway_name1_max_ev.classList.add("best-ev");
    } else {
        twoway_name1_max_ev.classList.remove("best-ev");
    }
    if (zeroKarmaEv2 == maxEv) {
        twoway_name2_zero_ev.classList.add("best-ev");
    } else{
        twoway_name2_zero_ev.classList.remove("best-ev");
    }
    if (ev2 == maxEv) {
        twoway_name2_max_ev.classList.add("best-ev");
    } else {
        twoway_name2_max_ev.classList.remove("best-ev");
    }

    threeway_result_header.classList.remove("active");
    threeway_result.classList.remove("active");

    if (!threeway_name1.querySelector("input").value || !threeway_name2.querySelector("input").value || !threeway_name3.querySelector("input").value) {
        threeway_warning.innerText = "Enter a team name";
        return;
    }

    if (!threeway_sportsbookodds1.querySelector("input").value || !threeway_sportsbookodds2.querySelector("input").value || !threeway_sportsbookodds3.querySelector("input").value) {
        threeway_warning.innerText = "Enter a sportsbook odd";
        return;
    }

    realOdd1 = threeway_realodds1.querySelector("input").value;
    realOdd2 = threeway_realodds2.querySelector("input").value;
    let realOdd3 = threeway_realodds3.querySelector("input").value;
    bookOdd1 = threeway_sportsbookodds1.querySelector("input").value;
    bookOdd2 = threeway_sportsbookodds2.querySelector("input").value;
    let bookOdd3 = threeway_sportsbookodds3.querySelector("input").value;

    if (!realOdd1) {
        realOdd1 = "+100";
    }
    if (!realOdd2) {
        realOdd2 = "+100";
    }
    if (!realOdd3) {
        realOdd3 = "+100";
    }

    if (!correctOddsInput(realOdd1) || !correctOddsInput(realOdd2) || !correctOddsInput(realOdd3)) {
        threeway_warning.innerText = "Incorrect real odds format";
        return;
    }

    if (!correctOddsInput(bookOdd1) || !correctOddsInput(bookOdd2) || !correctOddsInput(bookOdd3)) {
        threeway_warning.innerText = "Incorrect sportsbook odds format";
        return;
    }

    threeway_warning.innerText = "";
    threeway_result_header.classList.add("active");
    threeway_result.classList.add("active");

    realOdd1 = correctAmericanOdd(realOdd1);
    realOdd2 = correctAmericanOdd(realOdd2);
    realOdd3 = correctAmericanOdd(realOdd3);
    bookOdd1 = correctAmericanOdd(bookOdd1);
    bookOdd2 = correctAmericanOdd(bookOdd2);
    bookOdd3 = correctAmericanOdd(bookOdd3);

    pReal1 = americanToDecimal(realOdd1);
    pReal2 = americanToDecimal(realOdd2);
    let pReal3 = americanToDecimal(realOdd3);

    pFair1 = worstCaseFairProbThreeWay(parseInt(bookOdd1), parseInt(bookOdd2), parseInt(bookOdd3), 0);
    pFair2 = worstCaseFairProbThreeWay(parseInt(bookOdd1), parseInt(bookOdd2), parseInt(bookOdd3), 1);
    let pFair3 = worstCaseFairProbThreeWay(parseInt(bookOdd1), parseInt(bookOdd2), parseInt(bookOdd3), 2);

    bet = threeway_payout.value;
    maxKarma = 0, payout = 0;
    if (bet === "50 (5 payout)") {
        maxKarma = 50;
        payout = 5;
    } else if (bet === "50 (10 payout)") {
        maxKarma = 50;
        payout = 10;
    } else if (bet === "100 (5 payout)") {
        maxKarma = 100;
        payout = 5;
    } else if (bet === "100 (10 payout)") {
        maxKarma = 100;
        payout = 10;
    } else if (bet === "200") {
        maxKarma = 200;
        payout = 10;
    } else if (bet === "300") {
        maxKarma = 300;
        payout = 10;
    }

    zeroKarmaEv1 = calculateZeroKarmaEV(pFair1, pReal1, payout);
    ev1 = calculateKarmaEV(pFair1, pReal1, maxKarma);
    zeroKarmaEv2 = calculateZeroKarmaEV(pFair2, pReal2, payout);
    ev2 = calculateKarmaEV(pFair2, pReal2, maxKarma);
    let zeroKarmaEv3 = calculateZeroKarmaEV(pFair3, pReal3, payout);
    let ev3 = calculateKarmaEV(pFair3, pReal3, maxKarma);

    threeway_maxbet_header.innerText = `${maxKarma} Bet EV`;

    threeway_result_name1.innerText = threeway_name1.querySelector("input").value;
    threeway_name1_zero_ev.innerText = zeroKarmaEv1;
    threeway_name1_max_ev.innerText = ev1;
    threeway_name1_fair.innerText = impliedProbToAmerican(pFair1);
    threeway_result_name2.innerText = threeway_name2.querySelector("input").value;
    threeway_name2_zero_ev.innerText = zeroKarmaEv2;
    threeway_name2_max_ev.innerText = ev2;
    threeway_name2_fair.innerText = impliedProbToAmerican(pFair2);
    threeway_result_name3.innerText = threeway_name3.querySelector("input").value;
    threeway_name3_zero_ev.innerText = zeroKarmaEv3;
    threeway_name3_max_ev.innerText = ev3;
    threeway_name3_fair.innerText = impliedProbToAmerican(pFair3);

    maxEv = Math.max(ev1, ev2, ev3, zeroKarmaEv1, zeroKarmaEv2, zeroKarmaEv3);

    if (zeroKarmaEv1 == maxEv) {
        threeway_name1_zero_ev.classList.add("best-ev");
    } else {
        threeway_name1_zero_ev.classList.remove("best-ev");
    }
    if (ev1 == maxEv) {
        threeway_name1_max_ev.classList.add("best-ev");
    } else {
        threeway_name1_max_ev.classList.remove("best-ev");
    }
    if (zeroKarmaEv2 == maxEv) {
        threeway_name2_zero_ev.classList.add("best-ev");
    } else{
        threeway_name2_zero_ev.classList.remove("best-ev");
    }
    if (ev2 == maxEv) {
        threeway_name2_max_ev.classList.add("best-ev");
    } else {
        threeway_name2_max_ev.classList.remove("best-ev");
    }
    if (zeroKarmaEv3 == maxEv) {
        threeway_name3_zero_ev.classList.add("best-ev");
    } else{
        threeway_name3_zero_ev.classList.remove("best-ev");
    }
    if (ev3 == maxEv) {
        threeway_name3_max_ev.classList.add("best-ev");
    } else {
        threeway_name3_max_ev.classList.remove("best-ev");
    }
}

// ================== PSP PLAYER LIST ==================
class PSPPlayerList {
    constructor(inputId, oddId, placementId, btnId, listId, deleteAllBtnId, storageKey, type) {
        this.input = document.getElementById(inputId);
        this.oddInput = document.getElementById(oddId);
        this.placementInput = document.getElementById(placementId);
        this.btn = document.getElementById(btnId);
        this.list = document.getElementById(listId);
        this.deleteAllBtn = document.getElementById(deleteAllBtnId);
        this.storageKey = storageKey;
        this.inputStorageKey = `${storageKey}-input-name`;
        this.oddStorageKey = `${storageKey}-input-odd`;
        this.placementStorageKey = `${storageKey}-input-placement`;
        this.type = type; // "sport" or "ingame"
        this.karmaPerPlacementSelect = type === "ingame"
            ? document.getElementById("psp2-karma-per-placement")
            : null;
        this.karmaPerPlacementStorageKey = `${storageKey}-karma-per-placement`;
        this.players = [];
        
        this.init();
    }
    
    init() {
        // Load players from storage
        const storageKeys = [this.storageKey];
        if (this.karmaPerPlacementSelect) {
            storageKeys.push(this.karmaPerPlacementStorageKey);
        }
        chrome.storage.local.get(storageKeys, (res) => {
            if (this.karmaPerPlacementSelect) {
                const storedRate = Number(res[this.karmaPerPlacementStorageKey]);
                this.karmaPerPlacementSelect.value = storedRate === 5 ? "5" : "10";
            }
            if (res[this.storageKey]) {
                this.players = res[this.storageKey];
            }
            this.render();
        });
        
        // Load input values from storage
        chrome.storage.local.get([this.inputStorageKey, this.oddStorageKey, this.placementStorageKey], (res) => {
            if (res[this.inputStorageKey]) this.input.value = res[this.inputStorageKey];
            if (res[this.oddStorageKey]) this.oddInput.value = res[this.oddStorageKey];
            if (res[this.placementStorageKey]) this.placementInput.value = res[this.placementStorageKey];
        });
        
        // Add event listeners
        this.btn.addEventListener("click", () => this.addPlayer());
        this.input.addEventListener("keypress", (e) => {
            if (e.key === "Enter") this.addPlayer();
        });
        this.input.addEventListener("input", () => this.saveInputs());
        this.oddInput.addEventListener("input", () => this.saveInputs());
        this.placementInput.addEventListener("input", () => this.saveInputs());
        this.deleteAllBtn.addEventListener("click", () => this.deleteAll());
        this.karmaPerPlacementSelect?.addEventListener("change", () => {
            chrome.storage.local.set({
                [this.karmaPerPlacementStorageKey]: Number(this.karmaPerPlacementSelect.value)
            });
            this.render();
        });
    }
    
    calculateEV(odd, placementStr) {
        // Parse placement as number
        const placement = parseFloat(placementStr);
        if (!odd || !placementStr || isNaN(placement)) return null;
        
        try {
            const impliedProb = americanToImpliedProb(parseInt(correctAmericanOdd(odd)));
            let payout;
            
            if (this.type === "ingame") {
                const karmaPerPlacement = Number(this.karmaPerPlacementSelect?.value) || 10;
                payout = Math.min(100, karmaPerPlacement * placement);
            } else {
                // PSP sport: min(300, 10*min(placement, 20) + max(0, placement-20))
                payout = Math.min(300, 10 * Math.min(placement, 20) + Math.max(0, placement - 20));
            }
            
            const ev = (impliedProb * payout).toFixed(2);
            return ev;
        } catch (e) {
            return null;
        }
    }
    
    addPlayer() {
        const playerName = this.input.value.trim();
        const odd = this.oddInput.value.trim();
        const placement = this.placementInput.value.trim();
        
        if (!playerName) return;
        
        this.players.push({
            name: playerName,
            odd: odd,
            placement: placement
        });
        this.input.value = "";
        this.oddInput.value = "";
        this.placementInput.value = "";
        this.saveInputs();
        this.save();
        this.render();
    }
    
    removePlayer(index) {
        this.players.splice(index, 1);
        this.save();
        this.render();
    }
    
    deleteAll() {
        this.players = [];
        this.save();
        this.render();
    }
    
    updatePlayer(index, field, value) {
        this.players[index][field] = value;
        this.save();
        this.render();
    }
    
    saveInputs() {
        chrome.storage.local.set({
            [this.inputStorageKey]: this.input.value,
            [this.oddStorageKey]: this.oddInput.value,
            [this.placementStorageKey]: this.placementInput.value
        });
    }
    
    save() {
        chrome.storage.local.set({ [this.storageKey]: this.players });
    }
    
    render() {
        this.list.innerHTML = "";
        
        // Find the maximum EV value
        let maxEV = -Infinity;
        this.players.forEach((player) => {
            const ev = this.calculateEV(player.odd, player.placement);
            if (ev !== null) {
                const evNum = parseFloat(ev);
                if (evNum > maxEV) {
                    maxEV = evNum;
                }
            }
        });
        
        this.players.forEach((player, index) => {
            const li = document.createElement("li");
            li.className = "psp-list-item";
            
            const nameSpan = document.createElement("span");
            nameSpan.className = "psp-list-item-name";
            nameSpan.textContent = player.name;
            
            const inputsContainer = document.createElement("div");
            inputsContainer.className = "psp-list-item-inputs";
            
            const oddInput = document.createElement("input");
            oddInput.type = "text";
            oddInput.placeholder = "Odd";
            oddInput.className = "psp-item-input";
            oddInput.value = player.odd || "";
            oddInput.addEventListener("change", (e) => this.updatePlayer(index, "odd", e.target.value));
            
            const placementInput = document.createElement("input");
            placementInput.type = "text";
            placementInput.placeholder = "Placement";
            placementInput.className = "psp-item-input";
            placementInput.value = player.placement || "";
            placementInput.addEventListener("change", (e) => this.updatePlayer(index, "placement", e.target.value));
            
            const evSpan = document.createElement("span");
            evSpan.className = "psp-item-ev";
            const ev = this.calculateEV(player.odd, player.placement);
            evSpan.textContent = ev !== null ? ev : "–";
            
            if (ev !== null && parseFloat(ev) === maxEV) {
                evSpan.classList.add("best-ev");
            }
            
            const removeBtn = document.createElement("button");
            removeBtn.className = "psp-remove-btn";
            removeBtn.textContent = "Remove";
            removeBtn.addEventListener("click", () => this.removePlayer(index));
            
            inputsContainer.appendChild(oddInput);
            inputsContainer.appendChild(placementInput);
            inputsContainer.appendChild(evSpan);
            inputsContainer.appendChild(removeBtn);
            
            li.appendChild(nameSpan);
            li.appendChild(inputsContainer);
            this.list.appendChild(li);
        });
    }
}

// Initialize PSP player lists
const pspList = new PSPPlayerList("psp-player-input", "psp-odd-input", "psp-placement-input", "psp-add-btn", "psp-player-list", "psp-delete-all-btn", "psp-players", "sport");
const psp2List = new PSPPlayerList("psp2-player-input", "psp2-odd-input", "psp2-placement-input", "psp2-add-btn", "psp2-player-list", "psp2-delete-all-btn", "psp2-players", "ingame");

// ================== LIVE UPDATES ==================
chrome.runtime.onMessage.addListener((message) => {
    if (message.type === "TEXT_UPDATE_REAL") {
        if (message.text?.[0]) {
            realTextState = message.text;
            realTeamNames = message.teamName;
            ufc = message.ufc;
            mTabs = message.mTabs;
            updatePopup();
            sendTeamsToFanDuel();
        }
    }

    if (message.type === "POLL_UPDATE") {
        realPollState = message.text;
        updatePopup();
    }

    if (message.type === "REAL_PAGE_ODDS_UPDATE" && oddsSource === "real-page") {
        realPageOdds = Array.isArray(message.text) ? message.text : [];
        updatePopup();
    }

    if (message.type === "TEXT_UPDATE_FD") {
        if (!oddsSourceInitialized || oddsSource !== "fd-page") return;
        fdTextState = message.text;
        updatePopup();
    }
});

// ================== INITIAL LOAD ==================
(async () => {
    chrome.storage.local.get("oddsSource", ({ oddsSource: savedOddsSource }) => {
        if (!oddsSourceInitialized) {
            oddsSource = savedOddsSource === "real-page" ? "real-page" : "fd-page";
            oddsSourceInitialized = true;
        }
        oddsSourceSelect.value = oddsSource;
        updateOddsSourceHeaders();
        if (oddsSource === "fd-page") {
            sendTeamsToFanDuel();
        }
        loadOddsSource();
    });

    let rTabs = await chrome.tabs.query({ url: "*://*.realapp.com/*" });
    if (rTabs.length) {
        chrome.runtime.sendMessage(
            { type: "READ_REAL_TAB", tabId: rTabs[0].id },
            (res) => {
                if (res?.text) {
                    realTextState = res.text;
                    realTeamNames = res.teamName;
                    ufc = res.ufc;
                    mTabs = res.mTabs;
                    realReady = true;
                    maybeRender();
                    sendTeamsToFanDuel();
                }
            }
        );

        chrome.runtime.sendMessage(
            { type: "READ_REAL_POLLS", tabId: rTabs[0].id },
            (res) => {
                if (res?.text) {
                    realPollState = res.text;
                    pollsReady = true;
                    maybeRender();
                }
            }
        );

        chrome.tabs.sendMessage(rTabs[0].id, { type: "START_OBSERVING" });
    }

})();

function loadOddsSource() {
    fdTextState = ["", "", "", "", "", ""];

    if (oddsSource === "real-page") {
        fdReady = true;
        realPageOdds = [];
        (async () => {
            const fdTabs = await chrome.tabs.query({ url: "https://sportsbook.fanduel.com/*" });
            if (oddsSource !== "real-page") return;
            fdTabs.forEach((tab) => {
                chrome.tabs.sendMessage(tab.id, { type: "STOP_OBSERVING_FD" });
            });

            const realTabs = await chrome.tabs.query({ url: "*://*.realapp.com/*" });
            if (oddsSource !== "real-page" || !realTabs.length) return;
            chrome.tabs.sendMessage(realTabs[0].id, { type: "START_OBSERVING" });
            chrome.runtime.sendMessage(
                { type: "READ_REAL_ODDS", tabId: realTabs[0].id },
                (res) => {
                    if (oddsSource !== "real-page") return;
                    if (res?.error) {
                        console.error("Could not read Real Page odds:", res.error);
                        return;
                    }
                    if (Array.isArray(res?.text)) {
                        realPageOdds = res.text;
                        updatePopup();
                    }
                }
            );
        })();
        updatePopup();
        return;
    }

    fdReady = false;
    (async () => {
        const fdTabs = await chrome.tabs.query({ url: "https://sportsbook.fanduel.com/*" });
        if (!oddsSourceInitialized || oddsSource !== "fd-page") return;
        if (!fdTabs.length) {
            fdReady = true;
            updatePopup();
            return;
        }

        const fdTabId = fdTabs[0].id;
        let observerError;
        for (let attempt = 0; attempt < 5; attempt++) {
            observerError = await new Promise((resolve) => {
                chrome.tabs.sendMessage(fdTabId, { type: "START_OBSERVING_FD" }, () => {
                    resolve(chrome.runtime.lastError?.message || "");
                });
            });
            if (!observerError) break;
            if (attempt < 4) await new Promise((resolve) => setTimeout(resolve, 500));
        }
        if (observerError) {
            console.error("Could not start FanDuel odds observation:", observerError);
            fdReady = true;
            maybeRender();
            return;
        }
        if (!oddsSourceInitialized || oddsSource !== "fd-page") return;

        await sendTeamsToFanDuel(fdTabId);
        if (!oddsSourceInitialized || oddsSource !== "fd-page") return;

        const response = await requestTabData("READ_FD_TAB", fdTabId);
        if (!oddsSourceInitialized || oddsSource !== "fd-page") return;
        if (response?.error) {
            console.error("Could not read FanDuel odds:", response.error);
        } else if (Array.isArray(response?.text)) {
            fdTextState = response.text;
        }
        fdReady = true;
        maybeRender();
    })();
}

function maybeRender() {
    updatePolls();
    updateEVCalculator();
    if (!realReady || !fdReady || !pollsReady) return;
    updatePopup();
}

function requestTabData(type, tabId) {
    return new Promise((resolve) => {
        chrome.runtime.sendMessage({ type, tabId }, (response) => {
            if (chrome.runtime.lastError) {
                resolve({ error: chrome.runtime.lastError.message });
                return;
            }
            resolve(response);
        });
    });
}

function reportRefreshError(source, response) {
    if (!response?.error) {
        delete realRefreshErrors[source];
        return;
    }

    if (realRefreshErrors[source] !== response.error) {
        console.error(`Could not refresh ${source}:`, response.error);
        realRefreshErrors[source] = response.error;
    }
}

async function refreshRealPageData() {
    if (realRefreshInProgress) return;
    realRefreshInProgress = true;

    try {
        const realTabs = await chrome.tabs.query({ url: "*://*.realapp.com/*" });
        if (!realTabs.length) return;

        const tabId = realTabs[0].id;
        const oddsSourceAtRequest = oddsSource;
        const [realResponse, pollsResponse, oddsResponse] = await Promise.all([
            requestTabData("READ_REAL_TAB", tabId),
            requestTabData("READ_REAL_POLLS", tabId),
            oddsSourceAtRequest === "real-page"
                ? requestTabData("READ_REAL_ODDS", tabId)
                : Promise.resolve(null)
        ]);

        let changed = false;
        reportRefreshError("Real Page data", realResponse);
        if (!realResponse?.error && Array.isArray(realResponse?.text)) {
            const nextTeamNames = Array.isArray(realResponse.teamName) ? realResponse.teamName : [];
            const nextTabs = Array.isArray(realResponse.mTabs) ? realResponse.mTabs : [];
            changed =
                JSON.stringify(realTextState) !== JSON.stringify(realResponse.text) ||
                JSON.stringify(realTeamNames) !== JSON.stringify(nextTeamNames) ||
                JSON.stringify(mTabs) !== JSON.stringify(nextTabs) ||
                ufc !== !!realResponse.ufc;

            realTextState = realResponse.text;
            realTeamNames = nextTeamNames;
            mTabs = nextTabs;
            ufc = !!realResponse.ufc;
            realReady = true;
        }

        reportRefreshError("Real Page polls", pollsResponse);
        if (!pollsResponse?.error && Array.isArray(pollsResponse?.text)) {
            if (JSON.stringify(realPollState) !== JSON.stringify(pollsResponse.text)) {
                changed = true;
            }
            realPollState = pollsResponse.text;
            pollsReady = true;
        }

        if (oddsSourceAtRequest === "real-page" && oddsSource === "real-page") {
            reportRefreshError("Real Page odds", oddsResponse);
            if (!oddsResponse?.error && Array.isArray(oddsResponse?.text)) {
                if (JSON.stringify(realPageOdds) !== JSON.stringify(oddsResponse.text)) {
                    changed = true;
                }
                realPageOdds = oddsResponse.text;
            }
        }

        if (changed) {
            sendTeamsToFanDuel();
            updatePopup();
        }
    } finally {
        realRefreshInProgress = false;
    }
}

refreshRealPageData();
const realRefreshInterval = setInterval(refreshRealPageData, 1000);
window.addEventListener("unload", () => clearInterval(realRefreshInterval));
