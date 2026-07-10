# CSP Capex: Consensus vs the Supply Chain

A single-file dashboard built around one question: **is consensus underestimating the scale and durability of AI datacenter capex growth?**

Central framing — NSR, *"How to interpret hyperscalers raising equity?"* (12 Jun 2026): consensus sees hyperscaler capex growth tapering to ~25% in 2027 and FCF recovering fast; the supply chain (Nvidia >$1tn orders, AMD MI450 >2x to $35bn, Broadcom "conservative" >$100bn AI semis) implies XPU spending up ≥60% and total AI datacenter capex up >55% in 2027 — with FCF going negative, not recovering.

**Live:** open `index.html` in any browser (no server needed), or via GitHub Pages.

## Tabs

1. **The Question** — verdict, KPI gap tiles, investment narrative
2. **Consensus View** — FactSet per-company capex taper + V-shaped FCF recovery; Visible Alpha aggregate (NSR Exh. 2)
3. **Supply-Chain Evidence** — XPU vendor build-up (NSR Exh. 3), AI mix, accelerator units, order books, physical gates, memory pricing
4. **The Gap: 2027–28** — consensus vs NSR bottom-up capex and FCF; 2027 industry DC capex bridge ($1.89tn vs $1.48tn, +27.7%)
5. **Company Read-Throughs** — NVDA / AVGO / AMD / MRVL / TSMC / Samsung–SK hynix–Micron / power & thermal; TSMC XPU durability exhibit (NSR Exh. 4)
6. **Funding & FCF Trough** — capex/OCF, D&A wave, EBIT absorption, equity-raise scoreboard, JPM funding stack, shadow capex
7. **Signals & Scenarios** — leading/coincident/lagging signals; BASE (higher-for-longer) / BULL ($3–4tn by 2030) / BEAR (consensus right)

## Contents

| File | Purpose |
|---|---|
| `index.html` | Rendering only — 7 tabs, Chart.js (CDN), all derived metrics computed in-browser. Contains **no hardcoded research numbers**. |
| `csp_data.js` | Machine-generated FactSet financials FY2020–FY2030E (actuals through FY2025), from `csp annual data.xlsx`. Never hand-edit. |
| `research_data.js` | Hand-curated research overlays (`RSRCH`): NSR exhibits, vendor evidence, read-through cards, financing moves, signals, scenarios. All values $bn. |

## Data & sources

- **Financials:** FactSet consensus via `csp annual data.xlsx` (revenue, capex, D&A, EBIT, OCF, FCF). MSFT coverage ends FY2029; aggregate series exclude years with incomplete coverage.
- **Consensus bases:** per-company charts use FactSet; NSR exhibits benchmark Visible Alpha (2027 capex +24% VA vs +17.5% FactSet). Both shown; the gap conclusion holds against either.
- **Research overlays:** NSR *Hyperscaler FCF / equity raises* (12-Jun-26, the central note), NSR earnings notes — Nvidia 1FQ27 (21-May-26), Broadcom 2FQ26 (4-Jun-26), AMD 1Q26 (6-May-26), NVDA CPU one-slider (26-May-26); UBS — NVDA (21-May-26), AVGO (3-Jun & 11-Jun-26), AMD/ARM agentic (24-Jun-26); J.P. Morgan *AI Capex 2.0* (16-Jun-26); NSR Quarterly Bibles; Counterpoint Memory (May-26).
- **Conventions:** NSR exhibit figures are used verbatim as printed (component sums/growth rates may differ by rounding). Charts use calendar years; company cards may quote fiscal periods with a badge (NVDA FY ends Jan, AVGO ends Nov).

## Refresh (two independent paths)

1. **FactSet path:** update `csp annual data.xlsx`, regenerate `csp_data.js` (label-based parse of the six blocks; final column header is misdated `1930` = FY2030). Do not touch `research_data.js`.
2. **Research path (earnings season):** hand-edit `research_data.js` — exhibits, read-through cards, financing scoreboard, signal readings. Do not touch `csp_data.js` or `index.html`.

Commit and push to `main`; GitHub Pages redeploys automatically.

*Not investment advice.*
