/* research_data.js — hand-curated research overlays for the CSP Capex dashboard.
   All monetary values are US$bn unless a key says otherwise (_bn suffix = $bn).
   Refresh path: hand-edit this file at earnings season. csp_data.js is machine-regenerated
   from FactSet (`csp annual data.xlsx`) and must never hold research numbers.
   NSR exhibit figures are used verbatim as printed — component sums and growth rates
   may differ from recomputation by rounding; do not "fix" them. */

const RSRCH = {

  meta: {
    asOf: '9 Jul 2026',
    centralNote: 'NSR "How to interpret hyperscalers raising equity?" (12 Jun 2026)',
    units: 'US$bn unless noted',
    consensusBasis: 'Visible Alpha (NSR exhibits) for aggregate tables; FactSet (csp_data.js) for per-company series'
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

  /* Hyperscaler financing moves (NSR 12-Jun-26) */
  financing: [
    ['Alphabet', '$85bn equity & equity-linked raise', 'Closed', 'critical'],
    ['Amazon', '$17.5bn delayed-draw term loan + filing for up to C$14bn Canadian debt', 'Active', 'serious'],
    ['Meta', '$30bn bonds (Oct-25); equity raise reportedly under evaluation', 'Evaluating', 'serious'],
    ['Oracle', '$45–50bn financing plan for 2026, roughly half equity-linked', 'Announced', 'serious'],
    ['Microsoft', 'Nothing announced — possibility openly discussed', 'Watch', 'warn']
  ],
  fcfPlaybook: 'NSR theory: hyperscaler CFOs are raising equity today because they know they will have to guide for negative FCF soon — raise against your equity before telling Wall Street. The 20-year TSMC playbook applies: rotate to suppliers while capex grows and FCF erodes; rotate back to the spenders when the FCF trough forms in expectations.',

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
    ['L1', 'Capex guidance revisions', 'First cut/deferral by any big-4', 'All raised at 1Q26; sell-side 2026/27 revised +9/+19% in-quarter — still chasing', 'good'],
    ['L2', 'Supply-vs-demand language (0–2)', '“Capacity ahead of demand”', '2.0 — all four supply-constrained through 2026; NVDA "gated by supply, not demand"', 'good'],
    ['L3', 'Vendor order books & commitments', 'Order-book flattening or cancellations', 'NVDA >$1tn orders; AVGO commitments $54bn→$128bn in one quarter', 'good'],
    ['L4', 'Memory contract price momentum', 'Falling >10% QoQ', '+67% QoQ 2Q26; HBM4E +90% premium coming 2H27', 'warn'],
    ['L5', 'TSMC XPU order book / CoWoS', 'Trim to AI outlook', 'XPU revs +76% 2027E, +27%/+19% beyond; CoWoS 93k→280k wpm', 'good'],
    ['L6', 'Credit access: IG spreads, project LTC', 'Spread widening; failed deals', 'Wide open; >$300bn YTD issuance; LTC 85–95%', 'warn'],
    ['L7', 'Equity-raise pipeline', 'MSFT is the last domino', 'GOOGL $85bn closed; META evaluating; ORCL $45–50bn plan; MSFT "openly discussed"', 'serious'],
    ['L8', 'Sell-side 2027 capex revisions', 'Direction of travel vs the +24%/+17.5% taper', 'Consensus has underestimated hyperscaler capex growth every year since 2024', 'warn']
  ],
  signalsC: [
    ['C1', 'Hyperscaler FCF guides', 'First explicit negative-FCF guide', 'Aggregate heading to <$65bn (~3% of revenue) in 2026; NSR sees −$106bn in 2027', 'serious'],
    ['C2', 'Capex / OCF', '≥0.80 stress; ≥1.0 deficit', 'Big-4 0.94x 2026E — in stress zone', 'serious'],
    ['C3', 'FCF margin (big-4)', '<10% strained; <0 critical', '~3% 2026E; META & AMZN negative on FactSet', 'serious'],
    ['C4', 'Cloud revenue growth', 'Decelerating while capex >40%', '+41% YoY and accelerating — capex is turning into revenue', 'good'],
    ['C5', 'XPU vendor prints vs guides', 'Miss vs AI guides', 'NVDA/AVGO/AMD all beat-and-raised through 1H26', 'good']
  ],
  signalsG: [
    ['G1', 'D&A/revenue vs projection', 'Actual above model', 'Agg 8.2% FY25 → ~13% FY28E — the committed wave is arriving on schedule', 'warn'],
    ['G2', 'Net leverage & off-BS obligations', 'Sustained net debt at any big-4', 'All near net cash; ORCL 2.7x net; off-BS growing', 'warn'],
    ['G3', 'Depreciation-life changes / impairments', 'Shortened GPU lives, write-downs', 'None disclosed', 'good']
  ]
};
