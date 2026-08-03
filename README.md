# CSP Capex: The Gap Closed — Now the FCF Question

A single-file dashboard that started with one question — **is consensus underestimating the scale and durability of AI datacenter capex growth?** — and now tracks what happened after consensus agreed.

**Thesis evolution.** The dashboard was built around NSR's contrarian call (*"How to interpret hyperscalers raising equity?"*, 12 Jun 2026): consensus 20–35% too low on 2027–28 hyperscaler capex, FCF going negative. Morgan Stanley moved first — GOOGL on 29 Jun, then the whole group on 12 Jul (*"$1.4trln of Capex, 4X in Compute Capacity"*), landing above NSR's bottom-up. Then the 2Q26 earnings cycle (23–31 Jul) settled it: **Visible Alpha consensus took '27 hyperscaler capex from $835bn to $1,057bn (+27%) in six weeks and '28 from $913bn to $1,202bn**, flipping aggregate FCF from +$71bn to −$127bn in '27 and from +$205bn to −$41bn in '28. NSR responded by raising again to **$1,262bn/'27 and $1,568bn/'28** with FCF at −$341bn/−$411bn.

Capex direction is no longer contested. Two things replaced it as the live questions:

1. **Does the burn deepen, or is the street underestimating OCF?** NSR raised '27 capex $236bn while leaving revenue and operating cash flow *completely unchanged* between its June and July vintages — so its entire raise flows to FCF. Consensus did the same, cutting '27 FCF $198bn while lifting OCF just $23bn. Every house has raised capex; none has meaningfully raised cash generation. Meanwhile all three clouds accelerated simultaneously (Azure +43% cc, AWS +36.8%, Google Cloud +82%) and aggregate backlog/RPO reached ~$2.4tn growing ~3x YoY. **Whether brokers raise OCF at 3Q26 is the single revision that decides which scenario is right.**
2. **Headline capex stopped being comparable.** Microsoft extended datacenter useful life 15→25 years, reclassifying finance leases to operating leases: CY26 capex optically falls **$190bn → $175bn with zero economic change** (MS: *"not lower economic investment"*). MS cut its MSFT FY27–29 forecasts −12% and UBS cut FY27 $261bn→$213bn purely on this, while MSFT's total lease obligations grew $178.7bn → $417.6bn in four quarters. Read the basis label on every capex figure.

**Live:** open `index.html` in any browser (no server needed), or via GitHub Pages.

## Tabs

0. **The Thesis, Rewritten** — the capitulation banner, KPI tiles on the new central exhibit, and the shift to the OCF question
1. **2Q26 Scorecard** — reported capex, guide moves, cloud growth, backlog and capacity language per company; ISI quarterly capex chart; **the quality-of-raise table** (compute vs cost vs accounting)
2. **Latest Forecasts** — NSR 31-Jul aggregate across four vintages, the FCF/capex-OCF table, Evercore ISI ten-company calendar-year per-company table, MS 12-Jul retained as the June baseline
3. **Prior vs New** — the estimate ladder across every view tracked, MS per-company prior→new revision math, FCF sign-flip, the frozen FactSet foil
4. **Revision Drivers** — cost-per-GW bridge (MS Exh.10), the DRAM capex revision, GW×$/GW reconciliation, GOOGL TPU math, META API math, revenue-per-watt
5. **Accounting & Depreciation** — the MSFT useful-life change with verbatim MS/UBS quotes, the lease-obligation series, the D&A ramp, NSR's replatforming test, and the *"which capex number am I looking at"* reference table
6. **Companies** — PT table (MS plus other houses), **MS GenAI ROIC unit economics**, per-company cards refreshed to the post-2Q26 notes, and the ORCL/CRWV/NBIS/IREN spend now sized by ISI
7. **Supply-Chain Evidence (Supporting)** — the bottom-up stack that predicted the capitulation: XPU build-up, accelerator units, order books, physical gates, TSMC (the one vendor that reported and raised), read-through cards
8. **Funding & FCF Trough** — the debt build, financing scoreboard, capex/OCF, D&A wave, JPM funding stack, shadow capex
9. **Signals & Scenarios** — leading/coincident/lagging signals, the AI-revenue watch table with the OCF-revision decider, BASE 55% / BULL 25% / BEAR 20%

## Contents

| File | Purpose |
|---|---|
| `index.html` | Rendering only — 10 tabs, Chart.js (CDN), all derived metrics (top-4 sums, gaps, revision deltas, capex/OCF, FCF margins, replatforming gaps, implied $/GW) computed in-browser. |
| `csp_data.js` | Machine-generated FactSet financials FY2020–FY2030E (actuals through FY2025), from `csp annual data.xlsx`. Never hand-edit. **Deliberately not refreshed** — the frozen consensus foil, now further behind than ever. |
| `research_data.js` | Hand-curated research overlays (`RSRCH`). All values $bn unless the key says otherwise. |

## Data & sources

- **Central note:** NSR *"Hyperscaler capex: The street is closing the gap with our views"* (31-Jul-26, Ferragu).
- **Supporting:** Evercore ISI *Cloud/Hyperscale Capex Model Q2:26* (30-Jul-26, Daryanani) · MS *"The Paths to 25-50% GenAI ROIC"* (27-Jul-26) · MS company notes GOOGL 23-Jul (PT $415→$400), META 30-Jul ($775), MSFT 30-Jul ($650→$600), AMZN 31-Jul ($330→$335) · UBS Microsoft 30-Jul ($480→$525) · NSR replatforming 31-Jul, memory cycle 24-Jul, TSMC model 29-Jul, earnings wrap 27-Jul.
- **Prior central notes, retained as the June baselines:** MS *"$1.4trln of Capex…"* (12-Jul-26) and MS Alphabet (29-Jun-26); NSR (12-Jun-26). All validated, all now exceeded.
- **Financials:** FactSet consensus via `csp annual data.xlsx`. MSFT coverage ends FY2029; aggregate series exclude years with incomplete coverage.

### Conventions & perimeters (important)

**Three perimeters, never mixed without labels:**

| Perimeter | Source | '27E |
|---|---|---|
| Top-4 DC capex | NSR/VA Exh.1/2/5, **12-Jun vintage** (`vaConsensus`, `nsrAlt`, `dcGuides`) | $835/$1,026bn |
| 5-co total-company incl. SpaceX | MS 12-Jul Exh.1 (`msCapex`), **superseded vintage** | $1,230bn |
| Aggregate / 10-co total-company | NSR 31-Jul (`nsrAgg`), Evercore ISI 30-Jul (`isiCapex`) | $1,057–1,262bn / $1,202bn |

**Capex basis warning.** Post-2Q26 the bases genuinely differ and are not interchangeable: MSFT all-in incl. finance leases ($41.0bn Jun-26) vs cash only ($35.8bn) · GOOGL cash ($44.9bn) · META incl. finance-lease principal ($31.1bn) · AMZN cash purchases of PP&E net ($53.1bn) · ORCL net of customer prepayments (reported runs $20–25bn higher). Tab 5 carries the reconciliation table.

- **MSFT is fiscal-June** in the MS revision table (FY27–29) while GOOGL/META/AMZN are calendar (2026–28). They occupy the same array positions in `msRevisions` but are **not the same periods** — `MSREVCAL` in `index.html` excludes MSFT from every calendar-year sum. This is also why no MS five-company calendar total exists post-2Q26, and why `isiCapex` became the per-company canon.
- **Evercore ISI quarterly scope gotchas** (all verified arithmetically, all documented in the key): the *annual* Core US Hyperscale row sums ten companies; the *quarterly* row sums six through Dec-25 and seven from Mar-26, when ISI adds CoreWeave. CRWV's own 2025 quarters sum to $11.199bn against a printed 2025 annual of $10.309bn. SPCX Jun-25 is internally inconsistent in the source and is carried as `null`. ISI's basis (cash, ex-finance-leases) is **inferred, not printed**.
- Exhibit figures are used **verbatim as printed** — component sums and growth rates may differ from recomputation by rounding; derived sums are labeled "derived."
- Charts use calendar years; company cards may quote fiscal periods with a badge (NVDA FY ends Jan, AVGO ends Nov, MSFT GW and capex on FY).

### Known-stale keys (labeled as such in the UI)

- `memPx` (memory contract prices) — **13 Jul 2026 vintage.** The 24-Jul NSR memory note is capacity/capex only, with no ASP or contract-price series and no NAND figures. Refresh at the next memory print.
- `readThroughs`, `categories`, `accelUnits`, `xpu`, `jpmStack` — May–Jun 2026 vendor prints. No semiconductor vendor reported inside the 2Q26 batch except TSMC. Refresh at the NVDA/AVGO prints.
- `msCapex`, `msGw`, `msCostPerGw`, `msFcf`, `msGooglTpu`, `msAiRevenue` — 12-Jul/29-Jun vintage, retained as the June baseline.

## Refresh (two independent paths)

1. **FactSet path:** update `csp annual data.xlsx`, regenerate `csp_data.js` (label-based parse of the six blocks; final column header is misdated `1930` = FY2030). Do not touch `research_data.js`. Note: refreshing this moves the frozen-consensus baseline the gap is measured against.
2. **Research path (earnings season / new notes):** hand-edit `research_data.js` — the aggregate and per-company keys, read-through cards, financing scoreboard, signal readings, scenario weights. Bump the `?v=` query string on the `research_data.js` tag in `index.html` or GitHub Pages will serve a cached copy.

Commit and push to `main`; GitHub Pages redeploys automatically.

*Not investment advice.*
