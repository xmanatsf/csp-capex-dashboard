# CSP Capex: How High Is Higher-for-Longer?

A single-file dashboard that started with one question — **is consensus underestimating the scale and durability of AI datacenter capex growth?** — and now tracks the answer.

**Thesis evolution.** The dashboard was built around NSR's contrarian call (*"How to interpret hyperscalers raising equity?"*, 12 Jun 2026): consensus 20–35% too low on 2027–28 hyperscaler capex, FCF going negative. On 29 Jun 2026 Morgan Stanley raised GOOGL '27 capex ~17% to $350bn on TPU math; on 12 Jul 2026 MS raised the whole group (*"$1.4trln of Capex, 4X in Compute Capacity, and AI Revenue Streams to Watch into '28"*): '27/'28 totals +9%/+10% to ~$1.23tn/$1.40tn across five companies (now including SpaceX), ~120GW of compute by '28, and **negative 2027 FCF published for META (−$29.8bn), AMZN (−$43.9bn) and GOOGL (−$33.4bn)** — combined −$107bn, almost exactly NSR's −$106bn call. The MS numbers land *above* NSR's bottom-up. The question shifts from *whether* to **how high, who funds it, and where the revenue comes from**.

**Live:** open `index.html` in any browser (no server needed), or via GitHub Pages.

## Tabs

1. **The Thesis, Updated** — capitulation banner, KPI gap tiles, the three new questions
2. **Latest Forecasts** — MS Exh.1 capex by company ('25–'28, SPCX as labeled add-on) + Exh.2 compute GW
3. **Prior vs New** — the estimate ladder (FactSet / VA / NSR / MS), MS-prior→MS-new revision math with company contributions, FCF sign-flip, the stale FactSet foil
4. **Revision Drivers** — cost-per-GW bridge (Exh.10), memory/shell/timeline/pull-forward tiles, GW×$/GW reconciliation, GOOGL TPU math, META API math, revenue-per-watt
5. **Companies (MS)** — GOOGL / META (top pick) / AMZN / MSFT / SPCX cards, PT table, Oracle & CoreWeave coverage note
6. **Supply-Chain Evidence (Supporting)** — the NSR/UBS/JPM bottom-up stack that called the capitulation: XPU build-up, accelerator units, order books, physical gates, TSMC durability, read-through cards
7. **Funding & FCF Trough** — MS FCF prior-vs-new, the debt build (META →$124bn, AMZN →$254bn), financing scoreboard, capex/OCF, D&A wave, JPM funding stack, shadow capex
8. **Signals & Scenarios** — leading/coincident/lagging signals (L8 sell-side revisions: CONFIRMED; C1 FCF guides: trigger met), AI-revenue watch table, BASE 60% / BULL 25% / BEAR 15%

## Contents

| File | Purpose |
|---|---|
| `index.html` | Rendering only — 8 tabs, Chart.js (CDN), all derived metrics (top-4 sums, gaps, revision deltas, implied $/GW) computed in-browser. Contains **no hardcoded research exhibit figures**. |
| `csp_data.js` | Machine-generated FactSet financials FY2020–FY2030E (actuals through FY2025), from `csp annual data.xlsx`. Never hand-edit. **Deliberately not refreshed** — it is the stale-consensus foil the MS raise is measured against. |
| `research_data.js` | Hand-curated research overlays (`RSRCH`): MS 12-Jul/29-Jun exhibits (`ms*` keys), NSR exhibits, vendor evidence, read-through cards, financing moves, signals, scenarios. All values $bn. |

## Data & sources

- **Central notes:** MS *"$1.4trln of Capex, 4X in Compute Capacity…"* (12-Jul-26, Nowak) and MS Alphabet *"Diving into '28 Compute Capacity, TPU Sales and Revenue to Come"* (29-Jun-26, PT $375→$415).
- **Supporting (prior central note):** NSR *Hyperscaler FCF / equity raises* (12-Jun-26) — validated and exceeded; NSR earnings notes (NVDA 21-May, AVGO 4-Jun, AMD 6-May); UBS (21-May / 3-Jun / 11-Jun / 24-Jun); J.P. Morgan *AI Capex 2.0* (16-Jun-26); NSR Quarterly Bibles; Counterpoint Memory (May-26).
- **Financials:** FactSet consensus via `csp annual data.xlsx`. MSFT coverage ends FY2029; aggregate series exclude years with incomplete coverage.

### Conventions & perimeters (important)

- **MS Exh.1 = total-company capex**, calendar years, five companies (GOOGL, AMZN, MSFT calendarized, META, SpaceX). **NSR Exh.1/2/5 = top-4 DC capex.** Comparisons across the two are labeled; top-4 subtotals (derived) are shown to keep perimeters comparable, with SPCX always a labeled add-on.
- **AMZN:** MS Exh.1 includes finance leases ($308/$318bn '27/'28); the MS model cash-capex line is $305.0/$314.8bn. Both bases labeled where used.
- **MSFT:** MS is CY (calendarized); FactSet is FY (ends Jun) — the CY-vs-FY mismatch inflates the MSFT slice of the MS-vs-FactSet gap.
- Exhibit figures (MS and NSR alike) are used **verbatim as printed** — component sums and growth rates may differ from recomputation by rounding (e.g. MS top-4 '27 sum 1,159 + SPCX 70 = 1,229 vs printed 1,230); derived sums are labeled "derived."
- Charts use calendar years; company cards may quote fiscal periods with a badge (NVDA FY ends Jan, AVGO ends Nov, MSFT GW on FY).

## Refresh (two independent paths)

1. **FactSet path:** update `csp annual data.xlsx`, regenerate `csp_data.js` (label-based parse of the six blocks; final column header is misdated `1930` = FY2030). Do not touch `research_data.js`. Note: refreshing this moves the "stale consensus" baseline the gap is measured against.
2. **Research path (earnings season / new notes):** hand-edit `research_data.js` — `ms*` keys, NSR exhibits, read-through cards, financing scoreboard, signal readings, scenario weights. Do not touch `csp_data.js` or `index.html`.

Commit and push to `main`; GitHub Pages redeploys automatically.

*Not investment advice.*
