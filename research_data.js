/* research_data.js — hand-curated research overlays for the CSP Capex dashboard.
   All monetary values are US$bn unless a key says otherwise (_bn suffix = $bn).
   Refresh path: hand-edit this file at earnings season. csp_data.js is machine-regenerated
   from FactSet (`csp annual data.xlsx`) and must never hold research numbers.
   Exhibit figures (NSR, MS, ISI, UBS alike) are used verbatim as printed — component sums and
   growth rates may differ from recomputation by rounding; do not "fix" them.

   THREE PERIMETERS after the 2Q26 refresh — never mix without labeling:
     (a) top-4 DC capex .................. NSR Exh.1/2/5 June vintage (vaConsensus, nsrAlt, dcGuides)
     (b) 5-co total-company incl. SPCX ... MS 12-Jul-26 Exh.1 (msCapex) — superseded vintage
     (c) aggregate / 10-co total-company . NSR 31-Jul-26 (nsrAgg) and Evercore ISI 30-Jul-26 (isiCapex)

   CAPEX-BASIS WARNING (new this cycle): headline capex is no longer comparable across
   companies or vintages. MSFT extended DC useful life 15→25yrs, reclassifying finance leases
   to operating leases — CY26 capex optically falls $190bn→$175bn with zero economic change.
   Bases in play: cash capex / all-in incl. finance leases / incl. finance-lease principal.
   Every capex figure below carries its basis. See the `accounting` key. */

const RSRCH = {

  meta: {
    asOf: '2 Aug 2026',
    centralNote: 'NSR "Hyperscaler capex: The street is closing the gap with our views" (31 Jul 2026, Ferragu)',
    supportingNotes: [
      'Evercore ISI "Cloud/Hyperscale Capex Model Q2:26 Update — $1 Trillion by CY26 Year End in Sight" (30 Jul 2026, Daryanani)',
      'MS "The Paths to 25-50% GenAI ROIC" (27 Jul 2026, Nowak) — the ROI answer',
      'MS per-company 2Q26: GOOGL 23-Jul (PT $415→$400), META 30-Jul (PT $775), MSFT 30-Jul (PT $600), AMZN 31-Jul (PT $335)',
      'UBS Microsoft "Winning Formula — Azure Estimates Up, Capex Reaffirmed" (30 Jul 2026, PT $480→$525)',
      'NSR "Hyperscaler replatforming 2Q26" (31 Jul 2026) · NSR Memory cycle update (24 Jul 2026) · NSR TSMC model update (29 Jul 2026) · NSR earnings wrap w/e 24-Jul (27 Jul 2026)',
      'MS "$1.4trln of Capex, 4X in Compute Capacity" (12 Jul 2026) — PRIOR central note; validated and now exceeded, retained as the June-vintage baseline',
      'NSR "How to interpret hyperscalers raising equity?" (12 Jun 2026) — the original bottom-up call, twice validated'
    ],
    units: 'US$bn unless noted',
    consensusBasis: 'Visible Alpha (NSR exhibits) for aggregate tables, now on the 30-Jul-26 vintage; FactSet (csp_data.js) for per-company series — FactSet xlsx deliberately NOT refreshed: it is the stale-consensus foil, now further behind than ever'
  },

  /* ============ NSR 31-Jul-2026 — the NEW central note ============ */

  /* NSR "The street is closing the gap with our views" (31 Jul 2026).
     Aggregate hyperscalers, TOTAL-COMPANY capex, $bn, calendar years.
     Four vintages side by side: NSR vs Visible Alpha consensus, at Jun-12 and Jul-30.
     2025 is reported and identical across all four. */
  nsrAgg: {
    src: 'NSR 31-Jul-26 "Hyperscaler capex: The street is closing the gap with our views"',
    perimeter: 'Aggregate hyperscalers, total-company capex (not DC-only), calendar years',
    basis: 'As printed by NSR; company-reported capex definitions, not re-based for the MSFT lease reclass',
    years: [2025, 2026, 2027, 2028],
    nsrJun: {
      label: 'NSR, 12-Jun vintage',
      revenue_bn: [1628, 1870, 2151, 2452], revenueGrowthPct: [15, 15, 15, 14],
      ocf_bn: [580, 735, 921, 1157],        ocfMarginPct: [36, 38, 41, 43],
      capex_bn: [383, 675, 1026, 1224],     capexGrowthPct: [69, 78, 52, 19],
      capexPctRev: [23, 35, 45, 46],        fcf_bn: [196, 60, -105, -67]
    },
    nsrJul: {
      label: 'NSR, 30-Jul vintage',
      revenue_bn: [1628, 1870, 2151, 2452], revenueGrowthPct: [15, 15, 15, 14],
      ocf_bn: [580, 735, 921, 1157],        ocfMarginPct: [36, 38, 41, 43],
      capex_bn: [383, 768, 1262, 1568],     capexGrowthPct: [69, 95, 69, 24],
      capexPctRev: [23, 39, 56, 58],        fcf_bn: [196, -13, -341, -411]
    },
    consJun: {
      label: 'VA consensus, 12-Jun vintage',
      revenue_bn: [1628, 1922, 2234, 2592], revenueGrowthPct: [15, 18, 16, 13],
      ocf_bn: [580, 735, 906, 1118],        ocfMarginPct: [36, 38, 41, 43],
      capex_bn: [383, 675, 835, 913],       capexGrowthPct: [69, 78, 24, 9],
      capexPctRev: [23, 35, 37, 35],        fcf_bn: [196, 60, 71, 205]
    },
    consJul: {
      label: 'VA consensus, 30-Jul vintage',
      revenue_bn: [1628, 1942, 2297, 2702], revenueGrowthPct: [15, 19, 18, 18],
      ocf_bn: [580, 731, 929, 1161],        ocfMarginPct: [36, 38, 40, 43],
      capex_bn: [383, 748, 1057, 1202],     capexGrowthPct: [69, 87, 36, 14],
      capexPctRev: [23, 37, 43, 41],        fcf_bn: [196, -18, -127, -41]
    },
    thesis: [
      'In June NSR argued consensus underestimated the buildout: the street implied capex growth slowing to ~25% in 2027 with FCF staying positive.',
      'Supply-chain signals — Nvidia\'s >$1tn order book, Broadcom\'s >$100bn AI outlook, the AMD MI450 ramp — pointed to >$1tn of 2027 capex, materially above consensus.',
      'That revision cycle has now started: major brokers have taken 2027 hyperscaler capex over $1tn versus roughly $835bn embedded beforehand, and NSR thinks further revision is likely.',
      'Broker models still assume growth decelerates to 14% in 2028. NSR expects investment stronger for longer, consistent with TSMC\'s long-term guide, leaving FCF in negative territory.',
      'The key question is whether this deepens the FCF burn, or the street is underestimating OCF growth.'
    ],
    note: 'NSR revenues and OCF are UNCHANGED between the two vintages — the entire raise flows straight to FCF. That is the whole argument: if OCF is right, the burn is real.'
  },

  /* Evercore ISI "Cloud/Hyperscale Capex Model Q2:26 Update" (30 Jul 2026, Daryanani).
     The ONLY clean calendar-year per-company table published post-2Q26 — MS's per-company
     notes mix calendar (GOOGL/META/AMZN) with fiscal-June (MSFT), so no MS 5-co calendar
     total exists this cycle. Adopted here as the per-company canon and as the widest perimeter.

     FIVE GOTCHAS, all verified arithmetically against Figure 1 — do not "fix":
       1. The ANNUAL "Core US Hyperscale" row sums all TEN companies.
          The QUARTERLY row sums only SEVEN (excludes SPCX, NBIS, IREN). Never cross-sum.
       2. The quarterly row ALSO excludes CoreWeave before Mar-26 — CRWV enters the total
          from Mar-26 onward. Verified exactly: Mar-25 through Dec-25 foot to the printed
          total only on a SIX-company scope; Mar-26 onward foot only on SEVEN. See
          qCoreScopeFrom below. This is ISI adding CRWV to coverage mid-series, not an error.
       3. CRWV's own quarterly series does not foot to its annual: the four 2025 quarters
          sum to 11.199 against a printed 2025 annual of 10.309. Both are carried verbatim.
       4. SPCX Jun-25 renders as 4,014.0 but is internally inconsistent (printed Q/Q -70.8%,
          and the 2025 annual does not foot). Carried as null — do NOT transcribe it.
       5. Basis is INFERRED as cash capex excluding finance leases (ISI does not state it):
          ISI's MSFT Jun-26 is $36.4bn vs the $41bn all-in MSFT reported. Treat as cash. */
  isiCapex: {
    src: 'Evercore ISI 30-Jul-26 Fig.1 "Cloud Capex ($ in M)"',
    perimeter: '10 companies, total-company capex, CALENDAR years (ORCL fiscal-May and MSFT fiscal-Jun both calendarized by ISI)',
    basis: 'Cash capex, excluding finance leases — INFERRED, not printed by ISI',
    caveat: 'ISI: "the capex data points include spend on buildings and other equipment, we believe the majority of the expenditures are on technical infrastructure investments"',
    years: [2024, 2025, 2026, 2027],
    cos: {
      GOOGL: { name: 'Alphabet',   capex_bn: [52.247, 91.447, 200.531, 297.268], growthPct: [null, 75.0, 119.3, 48.2] },
      META:  { name: 'Meta',       capex_bn: [37.256, 69.691, 137.344, 206.936], growthPct: [null, 87.1, 97.1, 50.7] },
      MSFT:  { name: 'Microsoft',  capex_bn: [55.538, 83.398, 162.428, 204.318], growthPct: [null, 50.2, 94.8, 25.8] },
      AMZN:  { name: 'Amazon',     capex_bn: [81.560, 131.514, 220.003, 238.379], growthPct: [null, 61.2, 67.3, 8.4] },
      AAPL:  { name: 'Apple',      capex_bn: [9.995, 12.148, 12.449, 13.412],    growthPct: [null, 21.5, 2.5, 7.7] },
      CRWV:  { name: 'CoreWeave',  capex_bn: [8.702, 10.309, 33.522, 39.900],    growthPct: [null, 18.5, 225.2, 19.0] },
      ORCL:  { name: 'Oracle',     capex_bn: [5.168, 35.477, 76.054, 96.812],    growthPct: [null, 586.5, 114.4, 27.3] },
      SPCX:  { name: 'SpaceX',     capex_bn: [null, 12.609, 36.426, 72.532],     growthPct: [null, null, 188.9, 99.1] },
      NBIS:  { name: 'Nebius',     capex_bn: [null, 4.066, 23.494, 26.386],      growthPct: [null, null, 477.8, 12.3] },
      IREN:  { name: 'IREN',       capex_bn: [null, 0.828, 5.364, 6.250],        growthPct: [null, null, 547.4, 16.5] }
    },
    coreTotal_bn: [250.466, 451.487, 907.622, 1202.193],   /* printed; ALL TEN companies */
    coreTotalGrowthPct: [53.8, 73.3, 101.0, 32.5],
    /* Quarterly, $bn. SEVEN-company scope on the total row (no SPCX/NBIS/IREN). */
    qLabels: ['Mar-25','Jun-25','Sep-25','Dec-25','Mar-26','Jun-26','Sep-26E','Dec-26E','Mar-27E','Jun-27E','Sep-27E','Dec-27E'],
    qCos: {
      GOOGL: [17.197, 22.446, 23.953, 27.851, 35.674, 44.924, 54.791, 65.111, 65.586, 72.916, 77.010, 81.756],
      META:  [12.941, 16.538, 18.829, 21.383, 18.997, 30.116, 40.423, 47.808, 47.032, 50.563, 53.035, 56.306],
      MSFT:  [16.745, 17.383, 19.394, 29.876, 30.927, 36.368, 46.606, 48.526, 48.028, 49.800, 52.620, 53.869],
      AMZN:  [24.714, 32.183, 35.095, 39.522, 44.203, 54.208, 57.751, 63.840, 56.140, 58.724, 60.240, 63.275],
      AAPL:  [3.071, 3.462, 3.242, 2.373, 1.971, 3.442, 3.416, 3.621, 2.703, 3.848, 3.683, 3.178],
      CRWV:  [1.407, 2.453, 3.279, 4.060, 7.695, 8.208, 9.237, 7.920, 9.228, 9.697, 9.817, 11.158],
      ORCL:  [5.862, 9.080, 8.502, 12.033, 18.635, 16.493, 18.981, 21.945, 24.856, 26.509, 21.564, 23.882],
      SPCX:  [2.567, null, 4.760, 4.533, 7.847, 10.354, 8.645, 9.580, 12.787, 20.249, 21.994, 17.502],
      NBIS:  [0.544, 0.511, 0.956, 2.056, 2.473, 5.292, 8.059, 7.670, 6.379, 6.315, 6.365, 7.328],
      IREN:  [0.145, 0.184, 0.180, 0.320, 0.949, 1.625, 1.145, 1.645, 2.025, 2.025, 1.100, 1.100]
    },
    qCoreTotal_bn: [80.530, 101.092, 109.015, 133.038, 158.102, 193.759, 231.204, 258.812, 253.573, 272.059, 277.969, 293.424],
    qCoreScope: ['GOOGL','META','MSFT','AMZN','AAPL','ORCL'],   /* the six present in EVERY quarter */
    qCoreScopeFrom: { CRWV: 4 },   /* CRWV joins the printed quarterly total at index 4 (Mar-26) */
    qScopeNote: 'The printed quarterly total covers six companies through Dec-25 and seven from Mar-26, when ISI adds CoreWeave. Charts here stack all seven throughout and show both the stack sum and the printed total, so the scope change stays visible rather than hidden.',
    jun26Total_bn: 193.759, jun26GrowthPct: 92,
    revision: 'CY26 aggregate raised to >$900bn / +101% (from ~$800bn / +83%) on the addition of SPCX, NBIS and IREN, and to >$1.2tn in CY27',
    approach1tn: 'ISI: aggregate AI capex could approach ~$1tn in CY26 — the model is at >$900bn and does not include the long tail of private neoclouds',
    backlogAgg_tn: 2.4, backlogQoQPct: 15, backlogYoYx: 3,
    note: 'No standalone xAI line — xAI sits inside the SPCX entity in this dataset.'
  },

  /* ============ 2Q26 earnings scorecard (tab 1) ============ */

  /* Reported actuals + guidance changes from the Jun-26 quarter. Every capex figure
     states its basis, because they are no longer comparable across the group. */
  q2Actuals: {
    src: 'NSR MSFT 4FQ26 30-Jul-26; MS MSFT/META 30-Jul-26, GOOGL 23-Jul-26, AMZN 31-Jul-26; UBS MSFT 30-Jul-26; Evercore ISI 30-Jul-26; NSR earnings wrap 27-Jul-26',
    quarter: 'Jun-26 quarter (MSFT 4FQ26)',
    cos: {
      MSFT: {
        capexHeadline: '$41.0bn all-in · $35.8bn cash',
        capexBasis: 'All-in incl. finance leases; cash capex is the smaller number. The ~$5.2bn gap is leased additions to PP&E.',
        capexNums: [
          ['Capex, all-in', '$41.0bn (+69% YoY) — guide was "exceed $40bn"'],
          ['Capex, cash only', '$35.8bn (+110% YoY), 40.0% of revenue'],
          ['Next-quarter guide', '1FQ27 "exceed $50bn" — but on the NEW lease basis'],
          ['CY26 company guide', '$190bn reaffirmed → $175bn reported (accounting only)'],
          ['FY27 guide', 'Capex "to grow" YoY; FY27 FCF guided "positive"']
        ],
        cloud: 'Azure +43% cc — 3pts above the top of the 39-40% guide and 4pts faster than Mar-26. 1FQ27 guided +45% cc.',
        backlog: 'Commercial RPO $678bn, +84% YoY and +$51bn (~8%) QoQ; ~30% recognised in the next 12m, that portion up 37% YoY. Bookings +18% normalized.',
        capacity: '"Demand still exceeds supply"; 1 GW stood up in the Jun quarter — the third straight 1 GW quarter, ~3 GW in nine months (UBS: ~$30bn+ of incremental revenue capacity).',
        extra: 'OpenAI commercial arrangements = $24bn of FY26 revenue (7% of total, disclosed in the 10-K). The entire $51bn sequential RPO gain came from customers OUTSIDE the frontier labs.',
        verdict: 'good'
      },
      GOOGL: {
        capexHeadline: '$44.9bn',
        capexBasis: 'Cash capex (investing cash flow). No material finance-lease add-back.',
        capexNums: [
          ['Capex', '$44.9bn — 8.1% above the MS estimate'],
          ['2026 guide', '$180-190bn → $195-205bn — SECOND consecutive quarterly raise'],
          ['Implied growth', '~+120% YoY at the midpoint'],
          ['Mix', '~60% servers / ~40% data centres and networking'],
          ['2027 guide', '"continue to expect capex to increase significantly" — no number yet']
        ],
        cloud: 'Google Cloud $24.8bn, +82% YoY, +$4.74bn QoQ — the largest sequential revenue add of any hyperscaler this quarter. 36% EBIT margin on a 54% incremental margin.',
        backlog: 'Cloud backlog $514bn, +$52bn QoQ (+12%), 7% above the MS estimate.',
        capacity: '"Supply constrained through 2026." The guide raise was attributed to accelerated delivery of capacity — more compute, NOT component inflation.',
        extra: 'Gemini at 950m MAUs (+200m, +27%, since 4Q25). MS models ~3.5GW of TPU sales landing in \'27 and ~4GW in \'28.',
        verdict: 'good'
      },
      META: {
        capexHeadline: '$31.1bn',
        capexBasis: 'Includes principal payments on finance leases — META\'s own guided definition.',
        capexNums: [
          ['Capex', '$31.1bn incl. finance-lease principal'],
          ['2026 guide', '$125-145bn → $130-145bn — narrowed, floor raised only'],
          ['2027 guide', 'NONE GIVEN — the only one of the four with no forward number'],
          ['MS forecast change', '0% / 0% / 0% — MS did not move \'26/\'27/\'28'],
          ['Revenue', '$60.8bn; 3Q guide top end implies +26% YoY ex-FX']
        ],
        cloud: 'No cloud segment. The ROI test is ad revenue and the Muse API — MS models $8bn of revenue per 100MW at a 75% gross margin.',
        backlog: 'No backlog disclosure. The weakest revenue-visibility case in the group.',
        capacity: 'Not supply-constrained in the way the clouds are — META is building for internal training, not external demand it can already price.',
        extra: 'MS left its Meta capex forecast UNCHANGED because it was already at the top of the guided range. NSR: revenue +26% vs cash costs +35% with capex nearly doubling — "Meta spends more than it can afford."',
        verdict: 'warn'
      },
      AMZN: {
        capexHeadline: '$53.1bn',
        capexBasis: 'Cash purchases of PP&E, net. Excludes finance leases.',
        capexNums: [
          ['Capex', '$53.1bn — 3% below the MS estimate'],
          ['2026 guide', '~$200bn → ~$220bn — raised ON MEMORY COST, not on demand'],
          ['MS forecast', '$219.5bn (\'26) → $322.3bn (\'27) → $347.0bn (\'28), raised +2%/+6%/+10%'],
          ['D&A', '$20.0bn in the quarter; $86bn (\'26) → $148bn (\'28)'],
          ['FCF', '−$7.7bn in the quarter']
        ],
        cloud: 'AWS $42.2bn, +36.8% YoY — an 840bp acceleration from +28.4% in Mar-26. EBIT $16.6bn, 39.4% margin on a 56.9% incremental margin (flattered by a 1x $600mn energy-derivative benefit; ex-that 38%/52%).',
        backlog: 'AWS backlog $496bn, +$132bn QoQ — ~$20bn (5%) ahead of expectations. AI ARR $25bn, +67% QoQ, now 15% of total AWS ARR.',
        capacity: '"We will still not have enough capacity to meet all of the demand we have in 2026. And I believe this dynamic will also be true in 2027 too." — the strongest supply-constrained language published this cycle.',
        extra: 'The $20bn guide raise is a COST raise, not a capacity raise — memory pricing. That is a lower-quality spend signal than GOOGL\'s, which bought more compute.',
        verdict: 'good'
      },
      ORCL: {
        capexHeadline: '~$70bn FY27 net cash outlay',
        capexBasis: 'Net cash outlay after customer prepayments and timing; REPORTED capex will be $20-25bn higher.',
        capexNums: [
          ['FY26 net cash capex', '$48bn (after ~$8bn of prepayments/timing)'],
          ['FY27 guide', '~$70bn net cash outlay'],
          ['Prepay/timing add-back', '$20-25bn — reported capex lands materially higher'],
          ['ISI model', '$35.5bn (\'25) → $76.1bn (\'26E) → $96.8bn (\'27E), calendarized']
        ],
        cloud: 'Not MS-covered in this batch; carried via the ISI model and the funding tables.',
        backlog: 'Off-balance-sheet lease commitments $261bn; net leverage 2.7x — the sector\'s credit canary.',
        capacity: '—',
        extra: 'Outside the classic big-4 and outside the MS five, but inside the ISI ten. Its FY27 step-up is one of the largest single-company raises in the group.',
        verdict: 'serious'
      }
    },
    aggregate: {
      capexQtr_bn: 193.759, capexQtrGrowthPct: 92,
      backlog_tn: 2.4, backlogQoQPct: 15, backlogYoYx: 3,
      guideRaises: 'Four raises, zero cuts: GOOGL +$15bn (2nd straight quarter), AMZN +$20bn, META floor +$5bn, ORCL FY27 to ~$70bn. MSFT reaffirmed CY26 and cut only for accounting.',
      note: 'Two of the four raises were driven by cost or classification rather than incremental compute — GOOGL bought more capacity, AMZN paid more for the same, MSFT re-labelled. Read the quality of each raise, not just the sign.'
    }
  },

  /* ============ Accounting & depreciation (tab 5) — the new distortion axis ============ */

  accounting: {
    src: 'MS MSFT 30-Jul-26; UBS MSFT 30-Jul-26; MS GOOGL 23-Jul-26 Exh.5; MS META 30-Jul-26 Exh.5/7; MS AMZN 31-Jul-26 Exh.10; NSR MSFT 4FQ26 30-Jul-26',
    headline: 'Microsoft extended datacenter useful life 15 → 25 years, reclassifying finance leases to operating leases. CY26 capex optically falls $190bn → $175bn with no change in economic investment.',
    warning: 'Post-2Q26, headline capex is not comparable across companies (cash vs all-in vs incl. finance-lease principal) or across vintages (MSFT pre/post reclass). Read the basis label on every figure in this dashboard.',
    usefulLife: { from: 15, to: 25, unit: 'years', asset: 'Datacenter facilities' },
    msftBridge: {
      guideOld_bn: 190, guideNew_bn: 175, delta_bn: 15, annualized_bn: 30,
      msFy: { years: ['FY27E','FY28E','FY29E'], prior_bn: [250.0, 312.6, 375.1], now_bn: [220.1, 274.8, 329.2], pctPrinted: [-12.0, -12.1, -12.2] },
      ubsFy27: { prior_bn: 261, now_bn: 213, delta_bn: 48 },
      ubsAllIn: { years: ['FY22A','FY23A','FY24A','FY25A','FY26A','FY27E','FY28E'],
                  cash_bn: [23.886, 28.107, 44.477, 64.551, 115.948, 201.208, 234.817],
                  leases_bn: [5.314, 3.793, 11.223, 23.649, 29.352, 12.068, 13.986],
                  allIn_bn: [29.200, 31.900, 55.700, 88.200, 145.300, 213.276, 248.803] },
      leaseObligations: { labels: ['4QF25','1QF26','2QF26','3QF26','4QF26'], total_bn: [178.7, 183.4, 238.1, 281.8, 417.6] },
      impliedOldMethod: 'UBS: the ">$50bn" 1FQ27 guide is ~$57-58bn under the old method; the Dec-26 quarter implies ~$52bn new / ~$60bn old. Investors are likely to gross FY27 back up to ~$250bn.'
    },
    quotes: [
      { who: 'Morgan Stanley, 30-Jul-26', text: 'Bottom line, the capex commitment hasn\'t changed and optically falls to $175bn in CY26 from $190bn — but those costs mainly reappear in COGS. So, this dollar change reflects the accounting classification—not lower economic investment. … The figure therefore should not be characterized as a reduction in Microsoft\'s economic infrastructure investment - same demand signals, same capacity coming online.' },
      { who: 'UBS, 30-Jul-26', text: 'Net, we\'re lowering our FY27 capex estimate from $261 billion to $213 billion, but the bulk of this $48 billion delta is simply from the accounting change.' },
      { who: 'UBS, 30-Jul-26', text: 'The CY26 capex guidance revision to $175 billion is just an accounting change, taking leases that were previously accounted for as capex and now running them through the P&L (COGS and Other Income). But ex this accounting shift, there was no change in light of continued strong demand for compute resources.' }
    ],
    /* D&A ramp — the bill for the buildout arriving in the P&L. GOOGL/META/AMZN calendar, MSFT fiscal-June. */
    daRamp: {
      years: ['2025A', '2026E', '2027E', '2028E'],
      cos: {
        GOOGL: { da_bn: [21.136, 34.069, 74.109, 124.665], cagrPct: 81,   basis: 'Calendar; MS 23-Jul Exh.5 depreciation line' },
        META:  { da_bn: [18.616, 31.491, 58.977, 98.679],  cagrPct: 74.4, basis: 'Calendar; MS 30-Jul Exh.5/7 D&A' },
        AMZN:  { da_bn: [65.756, 86.246, 115.835, 148.509], cagrPct: 31,  basis: 'Calendar; MS 31-Jul Exh.10 D&A' },
        MSFT:  { da_bn: [null, 38.534, 53.826, 80.185],    cagrPct: 44,   basis: 'FISCAL June (FY26/27/28) — not calendar-comparable; NSR 30-Jul slide 16' }
      },
      note: 'GOOGL depreciation compounds 81% a year to \'28 and META 74%. This is the mechanism by which capex becomes an earnings problem — and why MSFT extending asset lives matters.'
    },
    /* Which capex number am I looking at? The reference table the dashboard now needs. */
    basisTable: [
      ['MSFT', 'All-in (cash + finance leases)', '$41.0bn Jun-26 quarter', 'Post-reclass the "all-in" number shrinks — fewer finance leases exist to add back'],
      ['MSFT', 'Cash capex only', '$35.8bn Jun-26 quarter', 'The line most comparable to GOOGL and AMZN'],
      ['GOOGL', 'Cash capex', '$44.9bn Jun-26 quarter', 'No material finance-lease add-back; cleanest series in the group'],
      ['META', 'Incl. finance-lease principal', '$31.1bn Jun-26 quarter', 'META guides on this basis; cash capex is ~$3.8bn/yr lower'],
      ['AMZN', 'Cash purchases of PP&E, net', '$53.1bn Jun-26 quarter', 'No finance-lease add-back shown by MS'],
      ['ORCL', 'Net cash outlay after prepayments', '$48bn FY26 → ~$70bn FY27', 'Reported capex runs $20-25bn HIGHER than the guided net figure'],
      ['Evercore ISI', 'Cash capex, all 10 cos', 'CY26E $907.6bn', 'Basis inferred, not printed — the only consistent cross-company calendar series'],
      ['NSR aggregate', 'Company-reported, as printed', 'CY26E $768bn', 'Not re-based for the MSFT reclass — mixes bases by construction']
    ]
  },

  /* NSR "Hyperscaler replatforming 2Q26" (31 Jul 2026) — YoY growth %, by quarter.
     The test: does the gap between revenue growth and CASH cost growth leave room for
     the depreciation wave? Slide footer misprints "18 June 2026"; cover date is correct. */
  replatforming: {
    src: 'NSR 31-Jul-26 "Hyperscaler replatforming 2Q26: Here is how to answer the ROI question"',
    perimeter: 'YoY growth %, not dollars. NSR estimates for Microsoft, VA consensus elsewhere. Ex one-off fines & charges.',
    periods: ['4Q25', '1Q26', '2Q26', '3Q26E', '4Q26E', '2026E'],
    lines: ['Revenues', 'Total cost', 'D&A', 'Cash cost & SBC', 'Operating income'],
    cos: {
      MSFT:  { rows: [[17,18,18,18,18,18], [13,17,17,17,16,17], [62,57,51,59,44,52], [5,9,10,6,9,8], [21,20,18,19,19,19]],
               verdict: 'good',
               take: '2026 D&A up 52%; cash costs 8% vs revenues 18%, making room for increasing EBIT margins. Tends to beat these expectations — margin expansion in each of the last 4 quarters.' },
      GOOGL: { rows: [[18,22,24,24,24,24], [16,18,21,23,23,21], [44,44,42,53,61,51], [14,16,20,21,19,19], [23,30,30,26,26,28]],
               verdict: 'good',
               take: 'D&A up +51% in 2026 from a low base. Cash costs growing 5pts slower than revenues make room for meaningful margin expansion.' },
      META:  { rows: [[24,33,28,23,23,26], [40,35,42,39,38,39], [21,54,46,59,67,57], [45,32,41,35,33,35], [6,30,9,0,1,9]],
               verdict: 'critical',
               take: 'Revenues up 26%, cash costs 35%, capex nearly doubling => margin squeeze. Meta spends more than it can afford. Investment for future performance, or inefficient AI strategy?' },
      AMZN:  { rows: [[14,17,20,12,15,16], [12,15,17,11,14,14], [25,33,31,27,37,32], [10,13,16,9,11,12], [29,30,37,20,18,25]],
               verdict: 'good',
               take: 'D&A up +32% in 2026. Cash costs 12% and growing 4pts slower than revenue, leaving ample space for margin growth.' }
    },
    thesis: 'The replatforming framework measures how increasing capital intensity drives revenue growth and efficiency improvement. Track the gap between cash-cost growth and revenue growth — that gap is the room available to absorb rising depreciation. The 2026 outlook strengthens for Microsoft, Google and Amazon; Meta continues overspending.'
  },

  /* MS "The Paths to 25-50% GenAI ROIC" (27 Jul 2026) — the answer to the ROI question,
     standardized on 1 GW of NVDA GB300. This is the OCF side of the FCF argument. */
  roic: {
    src: 'MS 27-Jul-26 "The Paths to 25-50% GenAI ROIC"',
    perGw: { allIn_bn: 39, itCapex_bn: 23, itLifeYrs: 5, nonItCapex_bn: 16, nonItLifeYrs: 15,
             chips: 410256, rackCost_mn: 4, depreciationPerYr_bn: 6 },
    paths: [
      /* [name, revenue/GW $bn, incremental EBIT margin %, NOPAT $bn, ROIC %, key assumption] */
      ['Hyperscaler GPU rental (IaaS)', 22.9, 67, 12.1, 31, '~410k GB300s, 3.6bn GPU hours, 75% utilization, $8.50/hr'],
      ['Model-enabled API, owned infra', 30.4, 75, 17.9, 46, '65% of capacity for inference, 2,750 tokens/sec/GPU, $1.75 per mn tokens'],
      ['Model-enabled API, 3P infra',    40.5, 31, 10.0, 25, 'Rents compute at $7.75/GPU-hr — the margin goes to the landlord']
    ],
    sensitivity: 'Token throughput 2,000-3,500 tokens/sec/GPU; token pricing $1.00-2.50 per mn. Stated ROIC range across paths: 25-50%.',
    read: 'At $39bn/GW and ~$6bn/yr of depreciation, every path clears the cost of capital — IF utilization and pricing hold. Owning the model AND the infrastructure is worth ~15pts of ROIC over renting either one. This is the strongest published answer yet to "where does the revenue come from", and it is the reason consensus OCF may be too low rather than capex too high.'
  },

  /* NSR memory cycle update (24 Jul 2026) — DRAM industry capex, before → after.
     NOT CSP capex. The revision is driven by NSR taking AI infrastructure spend to $3tn in 2030. */
  memoryCycle: {
    src: 'NSR 24-Jul-26 "$3tn AI capex in 2030 - implications for memory: similar tight supply; higher capex"',
    perimeter: 'DRAM INDUSTRY capex and wafer capacity (kWSPM) — not hyperscaler capex',
    years: [2025, 2026, 2027, 2028, 2029],
    before: { capex_bn: [49, 79, 106, 118, 152], capexGrowthPct: [60, 59, 35, 12, 28], cagrPct: 32,
              demandAi_kwspm: [415, 741, 1321, 1722, 2038], demandAiCagrPct: 49,
              deficitPctDemand: [0, -8, -16, -10, -4] },
    after:  { capex_bn: [49, 82, 116, 179, 195], capexGrowthPct: [60, 65, 43, 53, 9], cagrPct: 41,
              demandAi_kwspm: [415, 773, 1432, 2132, 2600], demandAiCagrPct: 58,
              deficitPctDemand: [0, -10, -16, -10, -4] },
    demandNonAi_kwspm: [1005, 1086, 1179, 1209, 1246],   /* UNCHANGED between vintages */
    cumulative2529_bn: 600,
    anchor2030_tn: 3,
    thesis: [
      'NSR increased its AI infrastructure spending forecast to $3tn in 2030, primarily reflecting updated comments from TSMC and ASML.',
      'The industry is coordinating capacity the best it can; NSR does not believe in persistent bottlenecks on a 5-year horizon.',
      'On that basis NSR now models memory players spending significantly more than consensus expects on capex over the period.',
      'This does not help short-term capacity constraints that result from long lead times, and keeps a return to equilibrium at the beginning of the next decade.'
    ],
    note: 'Cumulative DRAM capex exceeds $600bn between 2025-2029 — over 4x the previous five years. The 2028 raise (+$61bn) is the largest single year. Non-AI demand is entirely unchanged: 100% of the revision is AI.'
  },

  /* ============ MS 12-Jul-2026 + 29-Jun-2026 — PRIOR central notes, now the June baseline ============ */

  /* MS Exh.1 — total-company capex, $bn, calendar years. SpaceX first inclusion.
     SUPERSEDED as the central frame by nsrAgg (31-Jul), but retained in full: it is the
     June-vintage baseline the 2Q26 numbers are measured against, and index.html derives
     the top-4 subtotals and all the gap math from it. Post-2Q26 MS no longer publishes a
     comparable 5-co calendar total — its MSFT note is fiscal-June while GOOGL/META/AMZN
     are calendar — which is why isiCapex became the per-company canon. */
  msCapex: {
    src: 'MS 12-Jul-26 Exh.1',
    vintage: '12 Jul 2026',
    superseded: true,
    supersededBy: 'nsrAgg (NSR 31-Jul-26) for the aggregate; isiCapex (Evercore ISI 30-Jul-26) for per-company',
    perimeter: 'Total-company capex (not DC-only), calendar years; MSFT calendarized',
    years: [2025, 2026, 2027, 2028],
    cos: {
      GOOGL: [91, 190, 350, 375],
      AMZN:  [132, 218, 308, 318],
      MSFT:  [118, 190, 276, 344],
      META:  [72, 145, 225, 250],
      SPCX:  [13, 36, 70, 109]
    },
    total5_bn: [426, 779, 1230, 1396],          /* printed; top-4 sums derived in-browser */
    total5GrowthPct: [null, 83, 58, 13],        /* printed y/y */
    raisedTotalsPct: { y27: 9, y28: 10 },       /* "raising \'27/\'28 total hyperscaler capex by +9%/+10%" */
    notes: {
      MSFT: 'Calendarized to CY (fiscal year ends Jun); no standalone revision table in the note',
      AMZN: 'Exh.1 total capex incl. finance leases; MS model cash capex is $305.0/$314.8bn in \'27/\'28',
      SPCX: 'First inclusion — terrestrial compute; shown as add-on to the comparable top-4 perimeter'
    }
  },

  /* POST-2Q26 printed prior→new revisions, from the four MS company notes published 23-31 Jul.
     Every company now has a real prior/now pair — including MSFT, whose first published
     revision table is the whole lease-reclass story.
     ⚠ MSFT is on FISCAL-JUNE years (FY27-29) while the other three are calendar (2026-28).
     They occupy the same array positions but are NOT the same periods. Do not sum across. */
  msRevisions: {
    src: 'MS GOOGL 23-Jul-26 Exh.3/7; MS META 30-Jul-26 Exh.3/7; MS MSFT 30-Jul-26 Exh.1; MS AMZN 31-Jul-26 Exh.7/10',
    vintage: '23-31 Jul 2026',
    GOOGL: { src: 'MS 23-Jul-26 Exh.3', basis: 'cash capex, calendar years', years: [2026, 2027, 2028],
             prior: [189.596, 349.946, 374.946], now: [204.996, 375.046, 400.046],
             pctPrinted: [8.1, 7.2, 6.7], calendarComparable: true,
             note: 'The biggest raise of the group. MS: "we raise \'26/\'27 capex by 8%/7%. We now model $375bn of capex in \'27" — and PT CUT $415→$400 despite the raise, on the depreciation drag' },
    META:  { src: 'MS 30-Jul-26 Exh.3', basis: 'capex incl. finance-lease principal, calendar years', years: [2026, 2027, 2028],
             prior: [144.988, 225.488, 250.488], now: [144.654, 225.154, 250.154],
             pctPrinted: [0, 0, 0], calendarComparable: true,
             note: 'UNCHANGED — 0%/0%/0%. MS was already at the top of META\'s guided range, so the guide raise required no model change. The only one of the four MS did not move' },
    AMZN:  { src: 'MS 31-Jul-26 Exh.7', basis: 'cash purchases of PP&E net, calendar years', years: [2026, 2027, 2028],
             prior: [214.831, 304.957, 314.831], now: [219.545, 322.320, 347.028],
             pctPrinted: [2, 6, 10], calendarComparable: true,
             note: 'Raised on AWS ROIC ("AWS\'s strong and accelerating ROIC justifies more spend"). MS prose rounds to "$325bn/$350bn" — the exhibit figures above are the ones used here' },
    MSFT:  { src: 'MS 30-Jul-26 Exh.1', basis: 'TOTAL capex incl. finance leases, FISCAL JUNE years', years: [2027, 2028, 2029],
             fiscal: true, calendarComparable: false,
             prior: [250.0, 312.6, 375.1], now: [220.1, 274.8, 329.2],
             pctPrinted: [-12.0, -12.1, -12.2],
             note: 'The ONLY cut in the group — and it is entirely accounting. The DC useful-life extension 15→25yrs moves finance leases to operating leases; the cash reappears in COGS. MS: "this dollar change reflects the accounting classification—not lower economic investment." UBS cut FY27 $261bn→$213bn for the same reason' },
    summary: 'Three raises (+8.1%/+7.2%/+6.7% GOOGL, +2%/+6%/+10% AMZN, 0% META) and one accounting-only cut (MSFT −12%). Net of the MSFT reclass, MS moved the group UP again — six weeks after the 12-Jul raise it framed as already aggressive.'
  },

  /* MS Exh.2 — available compute capacity, GW (MSFT fiscal years). The "4X" claim. */
  msGw: {
    src: 'MS 12-Jul-26 Exh.2/3',
    years: [2025, 2026, 2027, 2028],
    total_gw: [30.5, 51.5, 80.4, 116.6],        /* ~4x; ~85GW incremental by YE28 */
    cos: {
      AMZN:  [13.8, 19.8, 27.8, 35.8],
      GOOGL: [5.0, 11.1, 20.2, 31.6],
      MSFT:  [7.5, 10.3, 14.5, 20.3],
      META:  [3.5, 8.4, 13.8, 21.2],
      SPCX:  [0.7, 2.0, 4.2, 7.8]
    },
    incrementalByYE28_gw: 85,
    note: 'GOOGL adds the most capacity (9/11 GW in \'27/\'28); AWS holds the most available compute in \'28 (35 vs GOOGL 31 GW); META reaches 14/21 GW by \'27/\'28 from ~3.5 GW at YE25 (55%/90% of \'26/\'27 additions first-party)'
  },

  /* MS Exh.10 — all-in cost per GW, $bn: prior (2Q:26) → new (3Q:26). The revision-driver math. */
  msCostPerGw: {
    src: 'MS 12-Jul-26 Exh.10',
    headline: 'GPU cost-per-GW up ~20% in one quarter on memory + powered-shell inflation',
    rows: [
      /* [architecture, prior $bn/GW, new $bn/GW, printed Δ%] */
      ['Rubin Ultra',       43, 50, 16],
      ['Vera Rubin',        41, 49, 19],
      ['GB300',             33, 39, 20],
      ['GB200',             29, 35, 21],
      ['TPUv7 (ASIC)',      27, 27,  1],
      ['Trainium3 (ASIC)',  15, 20, 36]
    ],
    shellPerMW: {
      low:   '$11–13mn/MW (GB200, TPU, Trainium)',
      high:  '$16–19mn/MW (GB300, Vera Rubin, Rubin Ultra)',
      prior: '~$10mn/MW and lower'
    },
    drivers: [
      'Memory/HBM: memory moves from HSD% to ~25% of Vera Rubin rack cost (and LSD%→HSD% of Blackwell GB200/GB300 racks) on updated BOMs',
      'Powered shell: outside-the-rack (building, electrical/mechanical) costs re-marked to $11–19mn/MW from ~$10mn prior',
      'Time: ground-to-open timelines stretched to as much as 3 years',
      'Urgency: builds pulled forward ahead of social/political backlash into the \'28 election — pulling inflation forward with them'
    ],
    method: 'IT hardware (racks/chips/memory/CPU/networking) + outside-rack costs → cost per GW across 10 chip types → applied to GPU/ASIC supply allocations by hyperscaler'
  },

  /* MS FCF & balance-sheet revisions ($bn). MS 3-co \'27 sum ≈ −$107bn — vs NSR top-4 −$106bn. */
  msFcf: {
    src: 'MS 12-Jul-26 Exh.11/13/18/21; MS 29-Jun-26 Exh.13',
    years: [2027, 2028],
    META:  { prior: [15.7, 30.8],  now: [-29.8, -2.7],
             ltDebtYears: [2026, 2027, 2028], ltDebtPath_bn: [83.7, 103.7, 123.7], newIssues_bn: [25, 20, 20] },
    AMZN:  { prior: [-12.5, 58.6], now: [-43.9, 2.9],
             ltDebt25_bn: 65.6, ltDebt26_bn: 154.1, ltDebt2728_bn: 254.1, newDebt27_bn: 100 },
    GOOGL: { years: [2026, 2027, 2028], now: [20.7, -33.4, 23.2], note: 'From the 29-Jun note; prior not re-printed' },
    MSFT:  { note: 'FCF revision not published' }
  },

  /* MS 29-Jun-26 GOOGL deep dive — the TPU math behind the $350bn/'27 raise. */
  msGooglTpu: {
    src: 'MS 29-Jun-26 Exh.1/2/5/9/10',
    avgoShip28_gw: 14, avgoTpu28_gw: 9, googlKeepPct: 60, merchant28_gw: 4,
    tpuRev_bn: { y27: 62.5, y28: 79.3 },        /* printed $62,472 / $79,269 mn */
    revPerGw_bn: 20, grossMarginPct: 20,
    rackAsp_mn: { v8: 1.4, v9: 1.6 },
    mediatekAdds_gw: { y27: 1, y28: 1.5 },
    adds28: { total_gw: 9, tpu_gw: 7, nvda_gw: 2 },
    cloud28_bn: { total: 308, core: 229, tpu: 79, ebit: 132 },   /* Cloud EBIT ≈45% of company EBIT in '28 */
    coreMonetizationPerWatt: '$15/$18 per watt in \'27/\'28 (core Cloud ex-TPU)',
    eps: { years: [2026, 2027, 2028], vals: [14.80, 16.30, 19.12] },
    depreciation_bn: { y25: 21.1, y28: 117.6, cagrPct: 77 },
    leases: '~$75bn of uncommitted DC leases 2026–31; powered shell (~30% of GW-scale cost) can be leased — Blackstone JV'
  },

  /* MS 12-Jul-26 — the AI revenue streams that justify the spend. */
  msAiRevenue: {
    src: 'MS 12-Jul-26 Exh.5–9',
    META: {
      callOptions: '5 under-appreciated call options worth ~+$10 of \'28 EPS in aggregate (~30% upside vs base $33.41) — "many paths to $38–40 of \'28 EPS"',
      musePricing: 'Muse Spark 1.1 API: $1.25 input / $4.25 output per 1M tokens — 30–85% below frontier peers',
      per100MW: { rev_bn: 8, eps: 2 },
      bridge: { racks: 741, gpus: 53333, tokens_tn: 5424, rev_mn: 8588, gmPct: 75,
                note: '100 MW of GB300 → 741 racks → 53,333 GPUs → 5,424tn tokens/yr → $8.6bn API revenue at 75% GM → +$1.91 of EPS (Exh.7)' }
    },
    AMZN: {
      awsGrowthPct: { y26: 35, y27: 40 },
      backlog: 'AWS backlog +$110bn Q/Q in 2Q26 to ~$475bn',
      perWatt: 'Growth guide implies only $7–9 of incremental revenue per incremental watt — the most conservative in the group (Exh.9)'
    },
    GOOGL: { cloudGrowth: 'Google Cloud +77%/+78% in 2Q:26/\'26; key tactical risk: GOOGL is compute-constrained' },
    exh9: 'Incremental revenue per incremental watt: AWS lowest (~$7 in 2026, rising); Google Cloud ex-TPU, META and Azure higher'
  },

  /* Price targets, refreshed post-2Q26. MS block first, then the other houses —
     the MSFT disagreement across houses is a feature, not an error: attribute every PT. */
  msValuation: {
    src: 'MS GOOGL 23-Jul-26, META/MSFT 30-Jul-26, AMZN 31-Jul-26 risk-reward pages',
    vintage: '23-31 Jul 2026',
    pts: { AMZN: 335, GOOGL: 400, META: 775, MSFT: 600, SPCX: 300 },
    ptsPrior: { AMZN: 330, GOOGL: 415, META: 775, MSFT: 650, SPCX: 300 },
    topPick: 'META',
    detail: [
      ['META',  '$775 — unchanged, still top pick', '20x \'28 EPS; bull $1,000 / bear $450. Capex forecast left unchanged; bear case explicitly flags "higher capital intensity from mis-execution around the data center build"'],
      ['AMZN',  '$335 (from $330, +2%)',            'Raised on AWS ROIC. AWS +36.8% with a $496bn backlog; MS models 40% AWS margins in \'27 on $101bn of EBIT (~60% of company EBIT). Bull $410 / bear $215'],
      ['GOOGL', '$400 (CUT from $415)',             'Capex raised +8%/+7% but the PT was CUT — depreciation compounding 81% a year to \'28 outruns the Cloud beat. FCF −$68bn in \'27. The cleanest illustration of the new regime'],
      ['MSFT',  '$600 (CUT from $650)',             '25x FY28e EPS $24.07; bull $795 / bear $250. Azure +43% cc with $678bn RPO, but gross margin steps down 68.8%→64.4% on depreciation'],
      ['SPCX',  '$300 (OW) — 12-Jul vintage, not refreshed', 'SOTP: Enterprise AI $152 + Connectivity $128 + X&Grok $12 + Space $8; bull $600 / bear $75']
    ],
    otherHouses: [
      ['MSFT', 'UBS', 'Buy, $525 (RAISED from $480)', 'Azure estimates up, capex reaffirmed; models FY27 all-in capex $213bn post-reclass, ~$250bn on the old method'],
      ['MSFT', 'NSR', 'Buy, $600', '~40% upside from ~$428; "capex visibility improving, re-platforming at work"'],
      ['TSMC', 'NSR', 'Buy, NT$3,160 (raised)', 'Top Pick for 2026; 18x CY28 EPS NT$172, ~40% upside']
    ],
    note: 'MS cut two of the five PTs while raising capex on both. That is the regime change in one line: more spend is no longer automatically more value.'
  },

  /* NSR Exhibit 2 — consensus (Visible Alpha), top-4 hyperscalers.
     JUNE VINTAGE (12-Jun-26), top-4 DC perimeter. Deliberately NOT updated: nsrAgg carries
     the 30-Jul consensus on a total-company aggregate perimeter and starts at 2025, so
     merging the two would splice two different perimeters. This key holds the only 2024
     history in the file and is the baseline the Jul-30 numbers are measured against. */
  vaConsensus: {
    vintage: '12 Jun 2026',
    perimeter: 'Top-4 DC capex — NOT comparable to nsrAgg (aggregate, total-company)',
    years: [2024, 2025, 2026, 2027, 2028],
    revenue_bn: [1416, 1626, 1922, 2234, 2592],
    revenueGrowthPct: [14, 15, 18, 16, 16],
    ocf_bn: [460, 576, 735, 906, 1118],
    ocfMarginPct: [32, 35, 38, 41, 43],
    capex_bn: [227, 380, 675, 835, 913],
    capexGrowthPct: [53, 69, 76, 24, 9],
    fcf_bn: [233, 196, 60, 71, 205]
  },

  /* NSR Exhibit 5 — NSR alternative (bottom-up) forecast, top-4 hyperscalers.
     JUNE VINTAGE (12-Jun-26). Superseded by nsrAgg.nsrJul, which takes '27/'28 from
     1,026/1,224 to 1,262/1,568. Retained for the 2024 history and the prior-vs-new story. */
  nsrAlt: {
    vintage: '12 Jun 2026',
    perimeter: 'Top-4 DC capex — NOT comparable to nsrAgg (aggregate, total-company)',
    years: [2024, 2025, 2026, 2027, 2028],
    revenue_bn: [1416, 1626, 1922, 2270, 2682],
    revenueGrowthPct: [14, 15, 18, 18, 18],
    ocf_bn: [460, 576, 735, 921, 1157],
    capex_bn: [227, 380, 675, 1026, 1224],
    capexGrowthPct: [53, 69, 76, 52, 19],
    capexPctRev: [16, 24, 35, 45, 46],
    aiCapex_bn: [147, 298, 569, 911, 1098],
    aiCapexGrowthPct: [166, 102, 91, 60, 20],
    nonAiCapex_bn: [80, 86, 105, 115, 127],
    fcf_bn: [233, 196, 60, -106, -67]
  },

  /* NSR Exhibit 1 — top-4 DC capex, latest company guides */
  dcGuides: {
    years: ['2024', '2025', '2026E'],
    cos: {
      MSFT: { capex_bn: [76, 118, 190], note: 'Guide (1Q26 earnings)' },
      GOOGL: { capex_bn: [53, 91, 185], note: 'Guide (1Q26 earnings)' },
      META: { capex_bn: [37, 72, 135], note: 'Guide (1Q26 earnings)' },
      AMZN: { capex_bn: [62, 100, 165], note: 'Guide (4Q25 earnings)' }
    },
    total_bn: [227, 380, 675],
    totalGrowthPct: [null, 67, 78],
    ai_bn: [148, 288, 575],
    aiGrowthPct: [null, 95, 100],
    nonAi_bn: [80, 92, 100]
  },

  /* NSR Exhibit 3 — XPU sales build-up. INDUSTRY-WIDE datacenter perimeter
     (hyperscalers + neoclouds + labs + enterprise), calendar years — NOT the
     big-4 hyperscaler capex number.
     12-JUN VINTAGE, not refreshed this cycle. Its $1,890bn '27E total DC number sits
     above both nsrAgg ($1,262bn, hyperscalers only) and isiCapex ($1,202bn, 10 cos) —
     that is the perimeter difference, not a disagreement. */
  xpu: {
    vintage: '12 Jun 2026',
    years: ['2025', '2026', '2027E'],
    vendors: [
      { t: 'Nvidia',   rev_bn: [162, 299, 420], g26: '84%',  g27: '~40%',  approx27: '>420' },
      { t: 'AMD',      rev_bn: [7, 15, 35],     g26: '105%', g27: '~130%', approx27: '>35' },
      { t: 'Broadcom', rev_bn: [12, 35, 80],    g26: '186%', g27: '~130%', approx27: '>80' },
      { t: 'Others',   rev_bn: [24, 40, 95],    g26: '69%',  g27: '~140%', approx27: '>95' }
    ],
    totalXpu_bn: [206, 390, 630],          /* printed totals; component sums differ by rounding */
    totalXpuGrowthPct: [null, 89, 60],
    otherAi_bn: [376, 593, 920],
    otherAiGrowthPct: [null, 58, 50],
    totalAiCapex_bn: [581, 982, 1550],
    totalAiGrowthPct: [null, 69, 60],
    nonAi_bn: [285, 311, 340],
    totalDc_bn: [866, 1293, 1890],
    totalDcGrowthPct: [null, 49, 46],
    consensus2027Dc_bn: 1480,
    nsrVsConsensusPct: 27.7
  },

  /* NSR Exhibit 4 — TSMC XPU revenues (durability beyond 2027).
     12-JUN VINTAGE. NOT superseded: the 29-Jul model update publishes no XPU line,
     only the HPC segment — see tsmcModel below. Keep both; do not blend them. */
  tsmcXpu: {
    vintage: '12 Jun 2026',
    src: 'NSR 12-Jun-26 Exh.4',
    years: [2024, 2025, 2026, 2027, 2028, 2029],
    rev_bn: [11.9, 23.4, 47.1, 82.7, 105.1, 125.4],
    growthPct: [null, 96, 101, 76, 27, 19]
  },

  /* NSR TSMC model update (29 Jul 2026) — the foundry's own guide raise, post-2Q26.
     TSMC's capex guide is the hardest physical corroboration of the CSP numbers:
     it is committed money against booked wafers. Slide footers misprint "18 June 2026". */
  tsmcModel: {
    src: 'NSR 29-Jul-26 "TSMC model update"',
    rating: 'Buy, TP raised to NT$3,160; Top Pick for 2026; 18x CY28 EPS NT$172, ~40% upside',
    capexGuide: { old: '$54-56bn', now: '$60-64bn', fy: 'FY26' },
    revenueGuide: { old: 'Above 30%', now: 'Slightly above 40%', fy: 'FY26 YoY' },
    years: ['FY25A', 'FY26E', 'FY27E', 'FY28E'],
    capex_bn: [40.895, 63.114, 76.701, 86.479],
    capexIntensityPct: [33, 36, 33, 31],
    consensusCapex_bn: [null, 61.708, 74.805, 85.803],
    revenue_bn: [122.4, 175.153, 231.671, 278.964],
    revenueGrowthPct: [null, 43.1, 32.3, 20.4],
    /* HPC segment — the AI proxy in this deck (no CoWoS or accelerator-revenue disclosure) */
    hpc_bn: [70.448, 116.243, 166.702, 206.711],
    hpcGrowthPct: [53.3, 65.0, 43.4, 24.0],
    hpcShareFy26Pct: 66,
    da_bn: [22.115, 24.149, 31.663, 38.683],
    q3Guide: 'Revenue $44.6-45.8bn (+36.6% YoY, +12.4% QoQ); GM 65.0-67.0%; OPM 56.0-58.0%',
    note: 'Revenue forecasts raised 5%/10% for FY26/FY27. 2Q26 GM came in at 67.7% against a 65.0-67.0% guide. NSR frames the update as following "2Q26 earnings and our updated datacenter capex forecast" — the same $3tn-by-2030 anchor behind the memory revision.',
    caveat: 'This deck contains NO CoWoS/advanced-packaging capacity numbers and no explicit AI-accelerator revenue line. HPC is the closest available proxy. The CoWoS figures elsewhere in this dashboard remain on their earlier vintage.'
  },

  /* Company read-through cards. fy = fiscal-calendar caveat badge.
     ⚠ VINTAGE: May–Jun 2026 prints. No semiconductor vendor reported inside this 2Q26 batch,
     so these cards are NOT post-2Q26. Label them as the supply-chain evidence that PREDICTED
     the capex raises now landing — which is exactly their evidentiary value. */
  readThroughsAsOf: 'May–Jun 2026 vendor prints',
  readThroughs: [
    {
      t: 'Nvidia', chip: 'Merchant XPU', fy: 'FY ends Jan — "1FQ27" = Apr-26 quarter',
      src: 'NSR 21-May-26; UBS 21-May-26',
      nums: [
        ['1FQ27 revenue', '$81.6bn (+85% YoY)'],
        ['1FQ27 datacenter', '$75.2bn (+92% YoY)'],
        ['Orders in hand', '>$1tn (GTC Mar-26)'],
        ['Blackwell+Rubin revs', '$175 / $340 / >$485bn (25/26/27)'],
        ['Supply metric (UBS)', '$145bn, +24% QoQ (~159% of FQ2 rev)'],
        ['Server CPU 2026', '$20bn (~33% share)']
      ],
      read: 'The $1tn order book alone implies revenues up at least 40% YoY in 2027 — "constrained by supply and datacenter readiness, not demand." NSR frames $3–4tn total AI DC spending by 2030 (Nvidia >$1tn revenue). Consensus has caught up to the order book; upside now hangs on supply.'
    },
    {
      t: 'Broadcom', chip: 'Custom ASIC + networking', fy: 'FY ends Nov — "FQ2-26" = May-26 quarter',
      src: 'NSR 4-Jun-26; UBS 3-Jun & 11-Jun-26',
      nums: [
        ['FQ2 AI revenue', '$10.8bn (+143% YoY)'],
        ['FQ3 guide (AI)', '$16.0bn (+49% QoQ)'],
        ['FY26 / FY27 AI', '~$56–57bn / guided "conservative" >$100bn (NSR $121bn, UBS $135bn)'],
        ['Purchase commitments', '$54bn → $128bn in one quarter ($55bn FY27 + $73bn FY28)'],
        ['GW pipeline', '10GW ships C2027; 20GW OpenAI+Anthropic through 2028 at $10–15bn/GW'],
        ['Financing', 'Apollo/Blackstone SPV, $35bn initial tranche; $6bn POs from two undisclosed customers']
      ],
      read: 'Guidance implies AI semis >2x in FY27 — and purchase commitments more than doubling in a single quarter is the hardest evidence in the stack that 2027–28 volumes are already contracted, not hoped for.'
    },
    {
      t: 'AMD', chip: 'Merchant XPU #2', fy: 'Calendar quarters',
      src: 'NSR 6-May-26; UBS 24-Jun-26',
      nums: [
        ['1Q26 datacenter', '$5.8bn (+57% YoY)'],
        ['MI450', 'On track for 2H26 ramp; multi-GW deals progressing'],
        ['DC GPU 2027', '>2x to ~$35bn (NSR total DC FY27E $56.8bn)'],
        ['Server CPU', '+70% YoY on agentic demand; share 45%'],
        ['2030 CPU TAM', 'Raised 2x to $120bn; UBS AMD server CPU $50bn C2030E']
      ],
      read: 'The second merchant supplier confirming >2x datacenter GPU growth in 2027 — the gap thesis does not rest on Nvidia alone. Agentic AI adds a parallel CPU cycle on top.'
    },
    {
      t: 'Marvell', chip: 'Networking / custom silicon', fy: 'Calendar reference',
      src: 'UBS 3-Jun-26 (AVGO read-across)',
      nums: [
        ['AI networking (AVGO)', '~30% of FY27 AI revs ≈ $41bn — the segment is exploding'],
        ['Nvidia networking', '+199% YoY; Spectrum-X > all other Ethernet combined'],
        ['XPU breadth', 'Foundational-model vendors adding custom-silicon programs; GCP may dual-source beyond AVGO']
      ],
      read: 'UBS flags an explicitly positive read-through: AI networking scales with every accelerator dollar, and XPU demand is broadening beyond the first design wins.'
    },
    {
      t: 'TSMC', chip: 'Foundry + advanced packaging', fy: 'Calendar years',
      src: 'NSR 12-Jun-26 Exh.4; UBS TPU build',
      nums: [
        ['XPU revenues', '$11.9bn (2024) → $125.4bn (2029E), still +19% in 2029'],
        ['TPU units (UBS)', '4.3M / 6.7M / 6.2M C26/27/28 on N3 (Ironwood, Sunfish) and N2 (Pumafish)'],
        ['Accelerator units ex-China', '9M (2025) → 26M (2027E) → 40M (2030E)'],
        ['Leading edge', 'Committed into 2027; CoWoS/SoIC the physical gate']
      ],
      read: 'TSMC’s 5-year XPU trajectory is the durability exhibit: growth continues unabated beyond 2027, supporting at least 20% capex growth in 2028. NSR’s preferred "safest play" on the buildout.'
    },
    {
      t: 'Samsung / SK hynix / Micron', chip: 'HBM & memory', fy: 'Calendar reference',
      src: 'UBS 21-May & 24-Jun-26; Counterpoint',
      nums: [
        ['HBM4E pricing', '~90% premium over HBM3E; majority of HBM consumption by 2H27'],
        ['DRAM', 'The gating factor on the whole TAM (UBS: "too constrained" for $300bn CPU TAM by 2030)'],
        ['UBS stance', 'Core long Micron — memory scarcity is where the capex gap gets priced first'],
        ['Margin transfer', 'HBM content growth = Nvidia GM headwind into C2028 = memory-maker revenue']
      ],
      read: 'Every incremental accelerator carries more HBM at higher prices. If bottom-up capex is right, memory is the tightest chokepoint — pricing power sits with SK hynix, Samsung and Micron through at least 2027.'
    },
    {
      t: 'Power & thermal', chip: 'Physical infrastructure', fy: '—',
      src: 'JPM AI Capex 2.0; NSR Bibles',
      nums: [
        ['Grid interconnect', '≤7-yr queues vs 2–3-yr DC planning cycle'],
        ['Gas turbines', '~5-yr utility-scale lead times; relief ~2029'],
        ['Behind-the-meter', '>90GW announced (TX ~40GW, UT ~15GW)'],
        ['Rack power', 'Vera Rubin ~200kW/rack; liquid cooling standard at AI density']
      ],
      read: 'A >55% AI capex year in 2027 needs gigawatts, turbines, transformers and liquid-cooling loops that are already the longest-lead items — power and thermal vendors hold multi-year visibility if the bottom-up view is right.'
    }
  ],

  /* Tab-4 category framework table: [layer, names, key 2026–27 metric, what it says about the gap] */
  categories: [
    ['Merchant XPU', 'Nvidia, AMD', 'NVDA >$1tn orders; AMD DC GPU >2x to $35bn (2027)', 'Order books already contract the 2027 capex consensus does not model'],
    ['Custom ASIC / XPU', 'Broadcom, Marvell, MediaTek', 'AVGO FY27 AI >$100bn "conservative"; commitments $128bn', 'Custom silicon doubling on top of merchant — the 60% XPU year'],
    ['Foundry', 'TSMC', 'XPU revs +76% (2027E), +27%/+19% beyond', 'Wafer bookings say growth continues unabated past 2027'],
    ['Advanced packaging', 'TSMC (CoWoS/SoIC), Amkor', 'CoWoS ~93k→~280k wpm by 2027', 'Capacity triple-builds only happen against committed demand'],
    ['HBM / memory', 'SK hynix, Samsung, Micron', 'HBM4E +90% price premium, majority of HBM by 2H27; DRAM gating', 'Scarcity pricing = the capex gap showing up in component costs first'],
    ['Networking', 'Nvidia, Broadcom, Marvell, Arista', 'NVDA networking +199% YoY; AVGO AI networking ~$41bn FY27', 'Attach-rate spend scales 1:1 with the accelerator ramp'],
    ['Power', 'Turbine, grid & BTM suppliers', '≤7-yr interconnect, ~5-yr turbines, >90GW BTM', 'Longest-lead confirmation that 2027–28 builds are real projects'],
    ['Thermal', 'Liquid-cooling chain', '~200kW racks make liquid cooling mandatory', 'Every bottom-up GW carries a thermal bill consensus capex ignores']
  ],

  /* Hyperscaler financing moves. Updated post-2Q26 — the MSFT row is the one that moved. */
  financing: [
    ['Alphabet', '$85bn equity & equity-linked raise closed; ~$75bn uncommitted DC leases \'26–31 + Blackstone powered-shell JV. MS now models $80bn of NEW debt raised between now and end-\'27 to fund $375bn/\'27 capex', 'Closed + modeled', 'critical'],
    ['Amazon', '$17.5bn term loan + C$14bn filing; MS models +$100bn of new debt in \'27 — LT debt $66bn (\'25) → $254bn (\'27–28). Capex now $322bn/\'27 on AWS ROIC', 'Modeled', 'critical'],
    ['Meta', '$30bn bonds (Oct-25); MS lays in $40bn of NEW debt to fund $225/$250bn \'27/\'28 capex — LT debt → $124bn by \'28. No 2027 capex guide given at 2Q26', 'Modeled', 'critical'],
    ['Oracle', '$45–50bn financing plan for 2026, roughly half equity-linked; FY27 net cash capex guided to ~$70bn with $20–25bn of prepay/timing on top. Net leverage 2.7x', 'Announced', 'serious'],
    ['Microsoft', 'STILL nothing announced — and now signalling it does not need to: FY27 FCF guided "positive" and CY26 capex reaffirmed, not raised. But total lease obligations went $178.7bn → $417.6bn in four quarters, so the funding moved off the capex line rather than away', 'Self-funding claim', 'warn']
  ],
  fcfPlaybook: 'NSR theory: hyperscaler CFOs are raising equity today because they know they will have to guide for negative FCF soon — raise against your equity before telling Wall Street. The 20-year TSMC playbook applies: rotate to suppliers while capex grows and FCF erodes; rotate back to the spenders when the FCF trough forms in expectations. Update 2-Aug-26: the trough is now IN CONSENSUS, not just in the bottom-up outliers — Visible Alpha carries negative aggregate FCF in 2026 (−$18bn), 2027 (−$127bn) AND 2028 (−$41bn), having modelled +$60/+$71/+$205bn six weeks earlier. The "rotate back to the spenders" leg is live rather than approaching. What is NOT yet in consensus is NSR\'s deeper burn (−$341bn/−$411bn) — the remaining disagreement is no longer about capex direction, it is about whether OCF keeps pace.',

  /* NSR Exh.1 AI vs non-AI mix (replaces old inline AI_MIX) */
  aiMix: { years: ['2024', '2025', '2026E'], ai_bn: [148, 288, 575], nonai_bn: [80, 92, 100] },

  /* Accelerator units (kept from JPM — single source, do not blend with UBS) */
  accelUnits: {
    src: 'JPM AI Capex 2.0, Fig 10 (units MM); GPU = NVDA+AMD, ASIC = TPU+Trainium+MTIA+Maia',
    years: ['2023', '2024', '2025', '2026E', '2027E'],
    gpu: [1.8, 5.0, 6.9, 9.5, 10.9],
    asic: [1.5, 2.4, 3.2, 6.8, 12.4]
  },

  /* Memory contract prices QoQ (Counterpoint / UBS).
     ⚠ STALE — no memory PRICING data in the 2Q26 PDF batch. The 24-Jul NSR memory note
     is capacity/capex only (kWSPM and $bn), with no ASP or contract-price series and no
     NAND figures at all. These rows remain on the 13-Jul vintage and must be labelled as
     such wherever rendered. See memoryCycle for what DID update. */
  memPxAsOf: '13 Jul 2026',
  memPx: [
    ['Server DDR5 (contract, QoQ)', '+65–80%', '+100–110%', '+40–45%', '+10%'],
    ['Mobile LPDDR5', '+45–50%', '+50–55%', '+80–85%', '+5%'],
    ['PC SoDIMM DDR5', '+30–40%', '+110–120%', '+30–40%', '+5%'],
    ['Server NVMe (NAND)', '+40–60%', '+110%', '+50–60%', '+20%']
  ],

  /* Signals: [id, signal, trigger/threshold, current reading, status]. Readings re-cut 2-Aug-26. */
  signalsL: [
    ['L1', 'Capex guidance revisions', 'First cut/deferral by any big-4', 'Four raises, zero demand-driven cuts at 2Q26: GOOGL $180–190bn→$195–205bn (SECOND straight quarterly raise), AMZN ~$200bn→~$220bn, META floor lifted to $130bn, ORCL FY27 to ~$70bn. MSFT\'s cut is accounting only — see G3', 'good'],
    ['L2', 'Supply-vs-demand language (0–2)', '“Capacity ahead of demand”', '2.0 and hardening. AMZN: "we will still not have enough capacity to meet all of the demand we have in 2026… and this dynamic will also be true in 2027 too." GOOGL "supply constrained through 2026"; MSFT "demand still exceeds supply". No hyperscaler claims to be caught up', 'good'],
    ['L3', 'Vendor order books & commitments', 'Order-book flattening or cancellations', 'NVDA >$1tn orders; AVGO commitments $54bn→$128bn in one quarter. ⚠ No semi vendor reported inside this batch — readings are May–Jun vintage and due a refresh at the Aug/Sep prints', 'good'],
    ['L4', 'Memory contract price momentum', 'Falling >10% QoQ', 'ESCALATED: memory stopped being only a chokepoint and became a capex DRIVER — AMZN raised CY26 capex ~$20bn explicitly "the higher cost of memory". NSR took cumulative 25–29 DRAM capex >$600bn (4x the prior five years) and 2028 DRAM capex +$61bn in one revision. ⚠ Contract-price series itself is 13-Jul vintage, not refreshed', 'warn'],
    ['L5', 'TSMC capex & AI order book', 'Trim to AI outlook', 'TSMC RAISED its FY26 capex guide $54–56bn→$60–64bn and its revenue guide from "above 30%" to "slightly above 40%". HPC revenue $70bn (FY25)→$116bn (FY26E)→$167bn (FY27E). Committed money against booked wafers — the hardest physical corroboration available', 'good'],
    ['L6', 'Credit access: IG spreads, project LTC', 'Spread widening; failed deals', 'Still wide open. MS now additionally models $80bn of new GOOGL debt through end-\'27 on top of META +$40bn and AMZN +$100bn. Nothing has failed to clear — but the modelled issuance keeps growing faster than the spending it funds', 'warn'],
    ['L7', 'Equity-raise pipeline', 'MSFT is the last domino', 'DOWNGRADED: MSFT guided FY27 FCF "positive" and reaffirmed rather than raised CY26 capex — it is signalling self-funding, not capitulation. But the pressure moved rather than vanished: total lease obligations went $178.7bn→$417.6bn in four quarters', 'warn'],
    ['L8', 'Sell-side 2027 capex revisions', 'Direction of travel vs the taper', 'SPENT — this signal did its job. Consensus \'27 went $835bn→$1,057bn (+27%) and \'28 $913bn→$1,202bn in six weeks; the taper is gone from consensus, not just from one model. The live question is no longer direction but distance: NSR sits $205bn above consensus in \'27 and $366bn above in \'28', 'good']
  ],
  signalsC: [
    ['C1', 'Hyperscaler FCF guides', 'First explicit negative-FCF guide', 'TRIGGER MET IN CONSENSUS, not just at the outliers. Visible Alpha now carries negative aggregate FCF in all three forecast years: −$18bn (\'26), −$127bn (\'27), −$41bn (\'28) — from +$60/+$71/+$205bn on 12-Jun. Per company MS models GOOGL −$68.0bn and META −$26.2bn in \'27. NSR is deeper still at −$341bn/−$411bn', 'critical'],
    ['C2', 'Capex / OCF', '≥0.80 stress; ≥1.0 deficit', 'BREACHED THE DEFICIT LINE in consensus: 1.02x (\'26E), 1.14x (\'27E), 1.04x (\'28E) on the 30-Jul VA vintage. On NSR\'s numbers 1.04x / 1.37x / 1.36x. Capex now exceeds every dollar of operating cash flow the group generates', 'critical'],
    ['C3', 'FCF margin (aggregate)', '<10% strained; <0 critical', 'Negative across the forecast horizon: −0.9% (\'26E), −5.5% (\'27E), −1.5% (\'28E) on consensus revenue. The V-shaped recovery consensus modelled in June is gone', 'critical'],
    ['C4', 'Cloud revenue growth', 'Decelerating while capex >40%', 'STRONGLY POSITIVE and the core of the bull case: Azure +43% cc (guide was 39–40%, next quarter guided 45%), AWS +36.8% (an 840bp acceleration from +28.4%), Google Cloud +82%. Aggregate backlog/RPO ~$2.4tn, +15% QoQ and ~3x YoY. If OCF is being underestimated, this is where it shows first', 'good'],
    ['C5', 'AI revenue disclosure quality', 'Vague or withdrawn AI revenue metrics', 'IMPROVING: AWS now discloses AI ARR ($25bn, +67% QoQ, 15% of AWS); MSFT disclosed OpenAI revenue ($24bn, 7% of FY26) and that the entire $51bn sequential RPO gain came from OUTSIDE the frontier labs — the strongest evidence yet that demand is not circular. META remains the exception: no backlog, no cloud segment, no 2027 guide', 'good']
  ],
  signalsG: [
    ['G1', 'D&A/revenue vs projection', 'Actual above model', 'Accelerating: GOOGL depreciation compounds 81%/yr to \'28 ($21bn→$125bn), META 74% ($19bn→$99bn), AMZN $66bn→$149bn. NSR replatforming shows 2026 D&A growth of 52% (MSFT), 51% (GOOGL), 57% (META), 32% (AMZN) — against revenue growth of 18/24/26/16%', 'serious'],
    ['G2', 'Net leverage & off-BS obligations', 'Sustained net debt at any big-4', 'MSFT total lease obligations $178.7bn→$417.6bn in four quarters — +$136bn in the Jun quarter alone. ORCL $261bn off-BS at 2.7x net leverage, with FY27 reported capex set to exceed the guided net outlay by $20–25bn. MS models sustained debt builds at all three of GOOGL/AMZN/META', 'critical'],
    ['G3', 'Depreciation-life changes / classification', 'Life changes, reclassifications, write-downs', 'FIRED — but in the flattering direction: MSFT EXTENDED datacenter useful life 15→25 years, moving finance leases to operating leases. CY26 capex optically falls $190bn→$175bn with zero economic change; MS cut FY27–29 −12% and UBS cut FY27 $261bn→$213bn purely on this. An extension defers cost recognition rather than accelerating it, so it is not the impairment the bear case watches for — but it breaks capex comparability across the group and it is the first time this cycle that an accounting choice moved a headline capex number', 'warn']
  ],

  /* Scenario cards. Reweighted 2-Aug-26 after the 2Q26 cycle: BASE 60→55, BEAR 15→20.
     Rationale for lifting the bear: two of the four capex raises this cycle were driven by
     component-cost inflation (AMZN, on memory) and accounting classification (MSFT) rather
     than incremental compute purchased — lower-quality spend signals than GOOGL's, which
     bought capacity. Offsetting that, cloud revenue and backlog accelerated hard, which is
     why BULL holds at 25 rather than rising. JUDGMENT CALL, not a printed figure. */
  scenariosAsOf: '2 Aug 2026',
  scenarios: [
    { name: 'BASE', prob: 55, title: 'The burn is real, and it gets funded',
      text: 'Consensus has arrived where the bottom-up work already was: $748bn (\'26) → $1,057bn (\'27) → $1,202bn (\'28), with aggregate FCF negative in all three years. Capex exceeds operating cash flow outright (1.14x in \'27). The market funds it — GOOGL +$80bn of debt, AMZN +$100bn, META +$40bn — because the revenue side is finally showing up: Azure +43% accelerating to a guided 45%, AWS +36.8% with a $496bn backlog and $25bn of AI ARR, Google Cloud +82% with a $514bn backlog, ~$2.4tn of aggregate RPO growing 3x a year. MS unit economics put every deployment path at 25–46% ROIC. Depreciation, not capex, becomes the equity story from here.',
      note: '<b>Confirmers:</b> 3Q26 backlog conversion holds; AI ARR keeps compounding at AWS; the modelled debt clears without spread widening; GOOGL gives its \'27 capex number and it starts with a 3. <b>Playbook:</b> the FCF trough is now IN consensus, so the "rotate back to the spenders" leg is live — but stay long the suppliers while memory stays the binding cost.' },
    { name: 'BULL', prob: 25, title: 'Consensus OCF is the thing that is wrong',
      text: 'NSR\'s framing taken literally: it held revenue and OCF flat between its June and July vintages and pushed the entire $236bn/\'27 raise into FCF — so its −$341bn burn is an artefact of not revising the revenue side. The 2Q prints argue it should have. Cloud growth accelerated at all three clouds simultaneously, backlog grew 3x YoY, and MSFT disclosed that its entire $51bn sequential RPO gain came from outside the frontier labs — demand is broad, not circular. If OCF compounds with the capacity instead of lagging it, capex above $1.5tn is affordable and the burn never materialises. TSMC raising its own capex guide $54–56bn→$60–64bn says the physical build is being underwritten by someone who can see the order book.',
      note: '<b>Confirmers:</b> OCF revisions start following capex revisions up; AWS AI ARR passes $40bn; incremental cloud margins hold above 50%; MSFT self-funds FY27 as guided with FCF positive. <b>Tell:</b> watch whether brokers raise OCF at 3Q26 — every house has raised capex and left cash generation alone.' },
    { name: 'BEAR', prob: 20, title: 'Cost inflation and accounting are doing the work',
      text: 'Look at WHY the numbers went up. Amazon added $20bn because memory got more expensive, not because it bought more compute — the same capacity at a worse price, and it still says it will be short in \'26 and \'27. Microsoft cut reported capex $15bn while adding $136bn of lease obligations in a single quarter, an accounting choice that flatters the P&L by extending asset lives to 25 years just as the depreciation wave hits. Meta is spending 35% more on cash costs against 26% revenue growth with no 2027 guide and no backlog to point at. Consensus capitulated at exactly the moment the quality of the spend deteriorated — and with every model now stripped of its taper, the first genuine guide cut has nothing to land on.',
      note: '<b>Watch order:</b> memory pricing (L4) and credit spreads (L6) first, then vendor bookings (L3) — not hyperscaler P&Ls, which lag by a year. <b>The specific tell:</b> another company adopting MSFT\'s useful-life treatment would confirm the sector is managing the optics of the depreciation wave rather than the wave itself (G3). <b>Next 90 days:</b> NVDA and AVGO prints (first vendor data since May–Jun) · GOOGL\'s \'27 capex number · MSFT 1FQ27 capex vs the ">$50bn" guide on the new basis · memory LTA outcomes · whether any broker raises OCF.' }
  ],

  /* JPM $5.5tn funding stack, 2026–2030 (moved from index.html — renders-only rule). */
  jpmStack: {
    src: 'JPM AI Capex 2.0 (16-Jun-26)',
    total_tn: 5.5,
    parts: [
      ['Organic cash flow', 1.0], ['HG bonds', 2.1], ['Leveraged finance', 0.4],
      ['Securitized', 0.3], ['Equity', 0.4], ['Alternative capital (TBD)', 1.4]
    ],
    note: '~$4.1tn debt-financed. The <b>$1.4tn &ldquo;alternative capital&rdquo;</b> tranche is the system&rsquo;s soft spot &mdash; GPU/ASIC financings (&gt;$3tn over 5 yrs) with unsolved asset-life/duration mismatch. Add &gt;$300bn of AI/DC debt YTD-26 and the Apollo/Blackstone 20GW SPV ($35bn tranche 1) on the vendor side.'
  },

  /* Shadow capex & funding gaps (moved from index.html — renders-only rule). [company, off-BS/commitments, funding stance] */
  shadowCapex: {
    src: 'JPM AI Capex 2.0, updated for 2Q26 disclosures (UBS MSFT 30-Jul-26; MS GOOGL 23-Jul-26)',
    rows: [
      ['META', '$238bn purchase commitments; $183bn leases not commenced; Hyperion SPV', '$25bn bond; $40bn new debt now in MS model; buybacks paused'],
      ['MSFT', 'Total lease obligations $178.7bn (4QF25) &rarr; <b>$417.6bn (4QF26)</b> &mdash; +$136bn in the Jun quarter alone as the useful-life change pushed finance leases into operating leases', 'Still no IG debut. FY27 FCF guided &ldquo;positive&rdquo; &mdash; the off-balance-sheet line is doing the funding the capex line no longer shows'],
      ['GOOGL', '~$37bn credit backstops (incl. Anthropic); ~$75bn uncommitted DC leases \'26–31; SPCX rental deal at ~$50/watt, $920mn/month from Sep-26', '$51bn notes + $85bn equity closed; MS now models a further <b>$80bn of debt</b> raised between now and end-\'27'],
      ['AMZN', '>$225bn Trainium revenue commitments', '$67bn bonds + $17.5bn term loan in 6 months; MS models +$100bn debt in \'27'],
      ['ORCL', '$261bn lease commitments off-BS; net leverage 2.7x; FY27 reported capex will exceed the ~$70bn guided net outlay by $20–25bn of prepayments', 'The sector&rsquo;s canary; $45–50bn 2026 financing plan, ~half equity-linked (not MS-covered)']
    ],
    note: 'The MSFT row is this cycle\'s lesson: a company can cut reported capex $15bn and grow its off-balance-sheet obligations $136bn in the same quarter. Headline capex is now the least reliable measure of what is actually being committed.'
  },

  /* Component-inflation → capex-guide feedback note (moved from index.html). */
  memGuideRaises: 'Component inflation is itself raising capex guides (META +$10bn, MSFT +~$25bn at 1Q26) — now corroborated top-down by MS Exh.10: cost-per-GW up ~20% in one quarter on memory and powered shells.'
};
