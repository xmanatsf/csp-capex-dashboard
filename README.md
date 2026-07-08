# CSP Capex Intelligence Dashboard

A single-file dashboard tracking the hyperscaler (META / MSFT / GOOGL / AMZN) AI-infrastructure capex cycle: spending trajectory, ROI (replatforming test), funding & balance sheet, AI supply chain, power constraints, and turn signals.

**Live:** open `index.html` in any browser (no server needed), or view via GitHub Pages.

## Contents

| File | Purpose |
|---|---|
| `index.html` | The dashboard — 7 tabs, Chart.js (CDN), all derived metrics computed in-browser |
| `csp_data.js` | Raw annual financials FY2020–FY2030E (FactSet consensus; actuals through FY2025), generated from `csp annual data.xlsx` |

## Data & sources

- **Financials:** FactSet consensus via `csp annual data.xlsx` (revenue, capex, D&A, EBIT, OCF, FCF). MSFT consensus coverage ends FY2029; aggregate series exclude years with incomplete coverage.
- **Guides & qualitative overlays** (1Q26 earnings, Apr–May 2026): New Street Research Quarterly Bibles (Hyperscale & Cloud 9-Jun-26; Foundries 16-Jun-26), J.P. Morgan *AI Capex 2.0* (16-Jun-26), Morgan Stanley Greater China Semis (6-Jul-26), UBS Memory Semis Monthly (3-Jul-26) & APAC Tech Strategy (4-Jul-26), Counterpoint Memory Outlook (May-26).

## Refresh

1. Update `csp annual data.xlsx` from FactSet, regenerate `csp_data.js` (label-based parse of the six blocks; final column header is misdated `1930` = FY2030).
2. Update the guide/qualitative constants at the top of the `<script>` block in `index.html` (`GUIDES`, `SPREAD26`, `AI_MIX`, `MEMPX`, signal tables) each earnings season.

Blueprint with full methodology, thresholds and page specs: `CSP_Capex_dashboard.md` (parent folder).

*Not investment advice.*
