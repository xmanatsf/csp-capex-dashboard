/* research_data.js — hand-curated research overlays for the CSP Capex dashboard.
   All monetary values are US$bn unless a key says otherwise (_bn suffix = $bn).
   Refresh path: hand-edit this file at earnings season. csp_data.js is machine-regenerated
   from FactSet (`csp annual data.xlsx`) and must never hold research numbers.
   Exhibit figures (MS and NSR alike) are used verbatim as printed — component sums and
   growth rates may differ from recomputation by rounding; do not "fix" them.
   Perimeter caveat baked into keys: MS Exh.1 = TOTAL-COMPANY capex (5 cos incl. SpaceX);
   NSR Exh.1/2/5 = top-4 DC capex. Never mix without labeling. */

const RSRCH = {

  meta: {
    asOf: '13 Jul 2026',
    centralNote: 'MS "$1.4trln of Capex, 4X in Compute Capacity, and AI Revenue Streams to Watch into \'28" (12 Jul 2026, Nowak)',
    supportingNotes: [
      'MS Alphabet "Diving into \'28 Compute Capacity, TPU Sales and Revenue to Come" (29 Jun 2026, PT $375→$415)',
      'NSR "How to interpret hyperscalers raising equity?" (12 Jun 2026) — prior central note; its bottom-up call is now validated and exceeded'
    ],
    units: 'US$bn unless noted',
    consensusBasis: 'Visible Alpha (NSR exhibits) for aggregate tables; FactSet (csp_data.js) for per-company series — FactSet xlsx deliberately NOT refreshed: it is the stale-consensus foil the MS raise is measured against'
  },

  /* ============ MS 12-Jul-2026 + 29-Jun-2026 — the new central notes ============ */

  /* MS Exh.1 — total-company capex, $bn, calendar years. SpaceX first inclusion. */
  msCapex: {
    src: 'MS 12-Jul-26 Exh.1',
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

  /* Printed prior→new revisions. META/AMZN from 12-Jul Exh.11/13; GOOGL from the 29-Jun note. */
  msRevisions: {
    src: 'MS 12-Jul-26 Exh.11/13; MS 29-Jun-26 Exh.13/16',
    META:  { years: [2026, 2027, 2028], prior: [144.981, 174.549, 205.549], now: [144.988, 225.488, 250.488],
             pctPrinted: [0, 29, 22], note: 'Higher depreciation cuts \'27/\'28 EPS −3%/−7%; funded with $40bn of new debt' },
    AMZN:  { basis: 'cash capex (Exh.1 "total capex" 308/318 adds finance leases)', years: [2026, 2027, 2028],
             prior: [208.319, 264.040, 244.387], now: [214.831, 304.957, 314.831],
             pctPrinted: [3, 15, 29], note: 'AWS revenue raised +3%/+7% \'27/\'28; EPS raised +2%/+3%' },
    GOOGL: { src: 'MS 29-Jun-26', years: [2025, 2026, 2027, 2028], cashCapex: [91.447, 189.596, 349.846, 374.846],
             prior27Approx: 300, pctPrinted27: '+17–19% (Exh.13: +18.9%)',
             note: 'Raised two weeks before the 12-Jul industry note — already inside its "prior"; do not double-count' },
    MSFT:  { note: 'No standalone revision table published — Exh.1 totals only' }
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

  /* MS price targets (12-Jul-26 Exh.4 + risk-reward pages). */
  msValuation: {
    src: 'MS 12-Jul-26 Exh.4/12/14 + risk-reward pages',
    pts: { AMZN: 330, GOOGL: 415, META: 775, MSFT: 650, SPCX: 300 },
    topPick: 'META',
    detail: [
      ['META',  '$775 (+16%) — top pick', '20x \'28 EPS $33; call options imply paths to $38–40; bull $1,000 / bear $450'],
      ['AMZN',  '$330 (+34%)',            '16x \'28 EPS $15; 25% \'26–28 EPS CAGR, 0.6x PEG; bull $400 / bear $210'],
      ['GOOGL', '$415 (+16%)',            '19x \'28 EPS $19; raised from $375 on 29-Jun; bull $480 / bear $250'],
      ['MSFT',  '$650 (OW)',              '30x CY27e EPS $21.76; bull $860 / bear $310'],
      ['SPCX',  '$300 (OW)',              'SOTP: Enterprise AI $152 + Connectivity $128 + X&Grok $12 + Space $8; bull $600 / bear $75']
    ]
  },

  /* NSR Exhibit 2 — consensus (Visible Alpha), top-4 hyperscalers */
  vaConsensus: {
    years: [2024, 2025, 2026, 2027, 2028],
    revenue_bn: [1416, 1626, 1922, 2234, 2592],
    revenueGrowthPct: [14, 15, 18, 16, 16],
    ocf_bn: [460, 576, 735, 906, 1118],
    ocfMarginPct: [32, 35, 38, 41, 43],
    capex_bn: [227, 380, 675, 835, 913],
    capexGrowthPct: [53, 69, 76, 24, 9],
    fcf_bn: [233, 196, 60, 71, 205]
  },

  /* NSR Exhibit 5 — NSR alternative (bottom-up) forecast, top-4 hyperscalers */
  nsrAlt: {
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
     big-4 hyperscaler capex number. */
  xpu: {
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

  /* NSR Exhibit 4 — TSMC XPU revenues (durability beyond 2027) */
  tsmcXpu: {
    years: [2024, 2025, 2026, 2027, 2028, 2029],
    rev_bn: [11.9, 23.4, 47.1, 82.7, 105.1, 125.4],
    growthPct: [null, 96, 101, 76, 27, 19]
  },

  /* Company read-through cards (tab 4). fy = fiscal-calendar caveat badge. */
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

  /* Hyperscaler financing moves (NSR 12-Jun-26, updated for MS 12-Jul-26 models) */
  financing: [
    ['Alphabet', '$85bn equity & equity-linked raise closed; ~$75bn uncommitted DC leases \'26–31 + Blackstone powered-shell JV (MS)', 'Closed', 'critical'],
    ['Amazon', '$17.5bn term loan + C$14bn filing; MS models +$100bn of new debt in \'27 — LT debt $66bn (\'25) → $254bn (\'27–28)', 'Modeled', 'critical'],
    ['Meta', '$30bn bonds (Oct-25); MS lays in $40bn of NEW debt to fund $225/$250bn \'27/\'28 capex — LT debt → $124bn by \'28', 'Modeled', 'critical'],
    ['Oracle', '$45–50bn financing plan for 2026, roughly half equity-linked (not MS-covered)', 'Announced', 'serious'],
    ['Microsoft', 'Nothing announced — possibility openly discussed; MS models $344bn CY28 capex without a published funding plan', 'Watch', 'warn']
  ],
  fcfPlaybook: 'NSR theory: hyperscaler CFOs are raising equity today because they know they will have to guide for negative FCF soon — raise against your equity before telling Wall Street. The 20-year TSMC playbook applies: rotate to suppliers while capex grows and FCF erodes; rotate back to the spenders when the FCF trough forms in expectations. Update 13-Jul-26: the playbook is confirmed — the raises preceded the sell-side going negative, and MS now publishes negative 2027 FCF for META, AMZN and GOOGL.',

  /* NSR Exh.1 AI vs non-AI mix (replaces old inline AI_MIX) */
  aiMix: { years: ['2024', '2025', '2026E'], ai_bn: [148, 288, 575], nonai_bn: [80, 92, 100] },

  /* Accelerator units (kept from JPM — single source, do not blend with UBS) */
  accelUnits: {
    src: 'JPM AI Capex 2.0, Fig 10 (units MM); GPU = NVDA+AMD, ASIC = TPU+Trainium+MTIA+Maia',
    years: ['2023', '2024', '2025', '2026E', '2027E'],
    gpu: [1.8, 5.0, 6.9, 9.5, 10.9],
    asic: [1.5, 2.4, 3.2, 6.8, 12.4]
  },

  /* Memory contract prices QoQ (Counterpoint / UBS) */
  memPx: [
    ['Server DDR5 (contract, QoQ)', '+65–80%', '+100–110%', '+40–45%', '+10%'],
    ['Mobile LPDDR5', '+45–50%', '+50–55%', '+80–85%', '+5%'],
    ['PC SoDIMM DDR5', '+30–40%', '+110–120%', '+30–40%', '+5%'],
    ['Server NVMe (NAND)', '+40–60%', '+110%', '+50–60%', '+20%']
  ],

  /* Signals: [id, signal, trigger/threshold, current reading, status] */
  signalsL: [
    ['L1', 'Capex guidance revisions', 'First cut/deferral by any big-4', 'All raised at 1Q26; MS raised \'27/\'28 totals another +9%/+10% on 12-Jul — the sell-side is still chasing', 'good'],
    ['L2', 'Supply-vs-demand language (0–2)', '“Capacity ahead of demand”', '2.0 — all four supply-constrained through 2026; NVDA "gated by supply, not demand"; MS: "ecosystem remains compute-constrained and urgency to spend remains high"', 'good'],
    ['L3', 'Vendor order books & commitments', 'Order-book flattening or cancellations', 'NVDA >$1tn orders; AVGO commitments $54bn→$128bn in one quarter', 'good'],
    ['L4', 'Memory contract price momentum', 'Falling >10% QoQ', '+67% QoQ 2Q26; HBM4E +90% premium coming 2H27; MS marks memory to ~25% of Vera Rubin rack cost', 'warn'],
    ['L5', 'TSMC XPU order book / CoWoS', 'Trim to AI outlook', 'XPU revs +76% 2027E, +27%/+19% beyond; CoWoS 93k→280k wpm', 'good'],
    ['L6', 'Credit access: IG spreads, project LTC', 'Spread widening; failed deals', 'Wide open; >$300bn YTD issuance; LTC 85–95%; MS models META +$40bn and AMZN +$100bn (\'27) of new debt clearing', 'warn'],
    ['L7', 'Equity-raise pipeline', 'MSFT is the last domino', 'GOOGL $85bn closed; META $40bn debt now in MS model; ORCL $45–50bn plan; MSFT "openly discussed"', 'serious'],
    ['L8', 'Sell-side 2027 capex revisions', 'Direction of travel vs the +24%/+17.5% taper', 'CONFIRMED: MS raised \'27/\'28 +9%/+10% to $1.23tn/$1.40tn — landing ABOVE NSR\'s bottom-up. The taper is gone from the MS model', 'good']
  ],
  signalsC: [
    ['C1', 'Hyperscaler FCF guides', 'First explicit negative-FCF guide', 'Trigger effectively met on the sell side: MS models negative \'27 FCF at META (−$29.8bn), AMZN (−$43.9bn) and GOOGL (−$33.4bn) — combined −$107bn ≈ NSR\'s −$106bn call', 'critical'],
    ['C2', 'Capex / OCF', '≥0.80 stress; ≥1.0 deficit', 'Big-4 0.94x 2026E — in stress zone', 'serious'],
    ['C3', 'FCF margin (big-4)', '<10% strained; <0 critical', '~3% 2026E; META & AMZN negative on FactSet', 'serious'],
    ['C4', 'Cloud revenue growth', 'Decelerating while capex >40%', '+41% YoY and accelerating — capex is turning into revenue', 'good'],
    ['C5', 'XPU vendor prints vs guides', 'Miss vs AI guides', 'NVDA/AVGO/AMD all beat-and-raised through 1H26', 'good']
  ],
  signalsG: [
    ['G1', 'D&A/revenue vs projection', 'Actual above model', 'Agg 8.2% FY25 → ~13% FY28E; MS models GOOGL depreciation $21bn→$118bn \'25→\'28 (77% CAGR) and META D&A cutting \'27/\'28 EPS −3%/−7%', 'warn'],
    ['G2', 'Net leverage & off-BS obligations', 'Sustained net debt at any big-4', 'MS now MODELS sustained debt builds: AMZN LT debt →$254bn, META →$124bn; ORCL 2.7x net; off-BS growing', 'serious'],
    ['G3', 'Depreciation-life changes / impairments', 'Shortened GPU lives, write-downs', 'None disclosed', 'good']
  ],

  /* Scenario cards (tab 7). Probabilities reweighted 13-Jul-26 after the MS raise. */
  scenarios: [
    { name: 'BASE', prob: 60, title: 'Higher for longer — now the sell-side base case',
      text: 'The MS path: $1.23tn (\'27, +58%) and $1.40tn (\'28, +13%) of 5-company capex on the way to ~120GW of compute by \'28. FCF prints negative at META, AMZN and GOOGL in \'27 and the market funds it (META +$40bn debt, AMZN +$100bn in \'27) because revenue delivery stays visible: AWS backlog ~$475bn, Google Cloud tripling to $308bn by \'28, TPU merchant sales ~$80bn. From here the scoreboard is revenue-per-watt, not capex.',
      note: '<b>Confirmers:</b> company guides step toward MS numbers at 2Q26 earnings; AWS backlog keeps compounding; TPU merchant sales materialize; debt issuance absorbed without spread widening. <b>Playbook:</b> suppliers still lead (memory tightest); rotate to hyperscalers as negative-FCF guides land and the trough forms in expectations.' },
    { name: 'BULL', prob: 25, title: '$3–4tn by 2030 — even $1.4tn proves low',
      text: 'NSR\'s long thesis with MS now on the escalator: cost-per-GW inflated ~20% in a single quarter and the ecosystem is still compute-constrained, so dollars-per-GW and GW both keep rising. SpaceX ($13bn→$109bn) shows demand forming outside the classic four; neoclouds and agentic CPUs stack on top; every sell-side raise since 2024 has been too small.',
      note: '<b>Confirmers:</b> another round of +10% sell-side raises; memory sold out into 2028; MSFT capitulates with a large raise (the last domino); TPU merchant sales beat $80bn.' },
    { name: 'BEAR', prob: 15, title: 'The capitulation top — MS raised into the peak',
      text: 'MS raising +9%/+10% two weeks after its own +17% Alphabet raise is the sell-side chasing, not leading. Circular financing (vendor SPVs, lab commitments), double-ordering and memory-cost inflation masquerade as demand; a credit event reprices AI paper; the first capex-guide cut lands 1H27 against freshly-raised bars — and the derating is violent precisely because no major model still contains a taper.',
      note: '<b>Watch order:</b> the bear case shows first in memory prices (L4) and credit spreads (L6), then vendor bookings (L3) — not in hyperscaler P&Ls. <b>Next 90 days:</b> 2Q26 big-4 earnings (Jul-26) · NVDA 2FQ27 print vs $91bn guide · TSMC 2Q26 & 3Q guide · MSFT financing decision · memory LTA outcomes.' }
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
    src: 'JPM AI Capex 2.0',
    rows: [
      ['META', '$238bn purchase commitments; $183bn leases not commenced; Hyperion SPV', '$25bn bond; $40bn new debt now in MS model; buybacks paused'],
      ['MSFT', '$63bn finance leases; $197bn DC leases not commenced (thru FY31)', 'Unfunded; debut IG issuance expected C2H26'],
      ['GOOGL', '~$37bn credit backstops (incl. Anthropic); ~$75bn uncommitted DC leases \'26–31 (MS)', '$51bn notes + $85bn equity — pre-funding FY27–28'],
      ['AMZN', '>$225bn Trainium revenue commitments', '$67bn bonds + $17.5bn term loan in 6 months; MS models +$100bn debt in \'27'],
      ['ORCL', '$261bn lease commitments off-BS; net leverage 2.7x', 'The sector&rsquo;s canary; $45–50bn 2026 financing plan, ~half equity-linked (not MS-covered)']
    ]
  },

  /* Component-inflation → capex-guide feedback note (moved from index.html). */
  memGuideRaises: 'Component inflation is itself raising capex guides (META +$10bn, MSFT +~$25bn at 1Q26) — now corroborated top-down by MS Exh.10: cost-per-GW up ~20% in one quarter on memory and powered shells.'
};
