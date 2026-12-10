/**
 * Verified Public Financial Data for Salesforce, Inc. (NYSE: CRM)
 *
 * Reporting Calendar:
 * - Salesforce's fiscal year runs February 1 through January 31.
 * - Annual figures are sourced from SEC Form 10-K filings (FY2022–FY2026).
 * - Quarterly figures cover FY2024–FY2026 and Q1–Q3 FY2027 (ended Oct 31, 2026) from SEC Form 10-Q & earnings releases.
 * - Institutional holdings reflect SEC Form 13F filings & public market disclosures (late 2026).
 * - Competitor comparison metrics represent approximate TTM / latest reported 2026 public figures.
 *
 * Derived ratios (such as Net Profit Margin % and YoY Growth %) are computed directly from the reported USD millions below.
 */

export const DATA_PROVENANCE = {
  ticker: 'NYSE: CRM',
  companyName: 'Salesforce, Inc.',
  fiscalYearEnd: 'January 31',
  latestAnnualPeriod: 'FY2026 (Ended Jan 31, 2026)',
  latestQuarterlyPeriod: 'Q3 FY2027 (Ended Oct 31, 2026)',
  marketSnapshotDate: 'Mid-December 2026',
  sources: [
    'Salesforce, Inc. SEC Form 10-K (FY2022–FY2026)',
    'Salesforce, Inc. SEC Form 10-Q & Quarterly Releases (FY2024–Q3 FY2027)',
    'SEC Form 13F Institutional Ownership Disclosures (2026)',
    'Public Market Data & Peer SEC Filings (2026)'
  ]
};

export const COMPANY_OVERVIEW = {
  name: 'Salesforce, Inc.',
  ticker: 'CRM',
  exchange: 'NYSE',
  founded: 1999,
  headquarters: 'Salesforce Tower, 415 Mission St, San Francisco, CA',
  ceo: 'Marc Benioff (Chair, CEO & Co-Founder)',
  employees: 83334,
  employeesPeriod: 'End of FY2026 (Jan 31, 2026)',
  website: 'salesforce.com',
  description:
    'Global enterprise cloud software leader providing AI-powered customer relationship management (CRM), autonomous enterprise agents (Agentforce), unified customer data infrastructure (Data 360), analytics (Tableau), enterprise integration (MuleSoft), and collaboration (Slack).',
  fy26Highlights: [
    {
      label: 'Total RPO (FY26)',
      value: '$72.4B',
      change: '+14% YoY',
      note: 'Remaining Performance Obligation as of Jan 31, 2026'
    },
    {
      label: 'Current RPO (FY26)',
      value: '$35.1B',
      change: '+16% YoY',
      note: 'Expected to be recognized within 12 months'
    },
    {
      label: 'Free Cash Flow (FY26)',
      value: '$14.4B',
      change: '+16% YoY',
      note: '$15.0B Operating Cash Flow (+15% YoY)'
    },
    {
      label: 'Cash & Marketable Sec.',
      value: '$9.6B',
      change: 'Jan 31, 2026',
      note: '$7.33B cash & cash equivalents + marketable securities'
    }
  ]
};

/**
 * Five-Year Annual Financials (USD in Millions, except EPS in USD)
 * Every number comes from SEC Form 10-K Consolidated Statements of Operations & Balance Sheets.
 */
export const ANNUAL_FINANCIALS = [
  {
    fiscalYear: 'FY2022',
    periodEnded: 'Jan 31, 2022',
    revenueM: 26492,
    subscriptionSupportM: 24657,
    professionalServicesM: 1835,
    costOfRevenueM: 7026,
    grossProfitM: 19466,
    operatingExpensesM: 18918,
    rdExpenseM: 4465,
    smExpenseM: 11855,
    gaExpenseM: 2598,
    restructuringM: 0,
    operatingIncomeM: 548,
    netIncomeM: 1444,
    dilutedEps: 1.48,
    nonGaapEps: null,
    nonGaapOpMarginPct: null,
    totalAssetsM: 95209,
    totalLiabilitiesM: 37078,
    revenueGrowthPct: null // Base year in 5-year window
  },
  {
    fiscalYear: 'FY2023',
    periodEnded: 'Jan 31, 2023',
    revenueM: 31352,
    subscriptionSupportM: 29689,
    professionalServicesM: 1663,
    costOfRevenueM: 8360,
    grossProfitM: 22992,
    operatingExpensesM: 21962,
    rdExpenseM: 5055,
    smExpenseM: 13526,
    gaExpenseM: 2553,
    restructuringM: 828,
    operatingIncomeM: 1030,
    netIncomeM: 208,
    dilutedEps: 0.21,
    nonGaapEps: null,
    nonGaapOpMarginPct: null,
    totalAssetsM: 98849,
    totalLiabilitiesM: 40490,
    revenueGrowthPct: 18.35 // (31352 - 26492) / 26492 * 100
  },
  {
    fiscalYear: 'FY2024',
    periodEnded: 'Jan 31, 2024',
    revenueM: 34857,
    subscriptionSupportM: 32979,
    professionalServicesM: 1878,
    costOfRevenueM: 8541,
    grossProfitM: 26316,
    operatingExpensesM: 21305,
    rdExpenseM: 4906,
    smExpenseM: 12877,
    gaExpenseM: 2534,
    restructuringM: 988,
    operatingIncomeM: 5011,
    netIncomeM: 4136,
    dilutedEps: 4.2,
    nonGaapEps: null,
    nonGaapOpMarginPct: null,
    totalAssetsM: 99823,
    totalLiabilitiesM: 40177,
    revenueGrowthPct: 11.18 // (34857 - 31352) / 31352 * 100
  },
  {
    fiscalYear: 'FY2025',
    periodEnded: 'Jan 31, 2025',
    revenueM: 37895,
    subscriptionSupportM: 35692,
    professionalServicesM: 2203,
    costOfRevenueM: 8643,
    grossProfitM: 29252,
    operatingExpensesM: 22047,
    rdExpenseM: 5493,
    smExpenseM: 13257,
    gaExpenseM: 2836,
    restructuringM: 461,
    operatingIncomeM: 7205,
    netIncomeM: 6197,
    dilutedEps: 6.36,
    nonGaapEps: null,
    nonGaapOpMarginPct: null,
    totalAssetsM: 102928,
    totalLiabilitiesM: 41755,
    revenueGrowthPct: 8.72 // (37895 - 34857) / 34857 * 100
  },
  {
    fiscalYear: 'FY2026',
    periodEnded: 'Jan 31, 2026',
    revenueM: 41525,
    subscriptionSupportM: 39388,
    professionalServicesM: 2137,
    costOfRevenueM: 9268,
    grossProfitM: 32257,
    operatingExpensesM: 23923,
    rdExpenseM: 5992,
    smExpenseM: 14345,
    gaExpenseM: 3008,
    restructuringM: 578,
    operatingIncomeM: 8334,
    netIncomeM: 7460,
    dilutedEps: 7.8,
    nonGaapEps: 12.52,
    nonGaapOpMarginPct: 34.1,
    totalAssetsM: 112305,
    totalLiabilitiesM: 53163,
    revenueGrowthPct: 9.58 // (41525 - 37895) / 37895 * 100
  }
].map((row, idx, arr) => {
  const prev = idx > 0 ? arr[idx - 1] : null;
  const grossMarginPct = Number(((row.grossProfitM / row.revenueM) * 100).toFixed(2));
  const operatingMarginPct = Number(((row.operatingIncomeM / row.revenueM) * 100).toFixed(2));
  const netMarginPct = Number(((row.netIncomeM / row.revenueM) * 100).toFixed(2));
  const totalExpensesM = row.costOfRevenueM + row.operatingExpensesM;
  const shareholdersEquityM = row.totalAssetsM - row.totalLiabilitiesM;
  const netIncomeGrowthPct =
    prev && prev.netIncomeM > 0
      ? Number((((row.netIncomeM - prev.netIncomeM) / prev.netIncomeM) * 100).toFixed(1))
      : null;

  return {
    ...row,
    totalExpensesM,
    shareholdersEquityM,
    grossMarginPct,
    operatingMarginPct,
    netMarginPct,
    netIncomeGrowthPct
  };
});

/**
 * Quarterly Financial Performance (FY2024 Q1 – FY2027 Q3)
 * Values in USD Billions for Revenue, Operating Income, Net Income, and Free Cash Flow; EPS in USD.
 * Note: Operating Income, EPS, and FCF are included for FY2026 and FY2027 YTD where verified in SEC 10-Q/earnings disclosures.
 */
export const QUARTERLY_FINANCIALS = [
  { id: 'Q1 FY24', quarter: 'Q1', fiscalYear: 'FY2024', periodEnded: 'Apr 30, 2023', revenueB: 8.25, netIncomeB: 0.2, operatingIncomeB: null, gaapEps: null, nonGaapEps: null, fcfB: null, yoyRevGrowthPct: 11.0 },
  { id: 'Q2 FY24', quarter: 'Q2', fiscalYear: 'FY2024', periodEnded: 'Jul 31, 2023', revenueB: 8.6, netIncomeB: 1.27, operatingIncomeB: null, gaapEps: null, nonGaapEps: null, fcfB: null, yoyRevGrowthPct: 11.0 },
  { id: 'Q3 FY24', quarter: 'Q3', fiscalYear: 'FY2024', periodEnded: 'Oct 31, 2023', revenueB: 8.72, netIncomeB: 1.22, operatingIncomeB: null, gaapEps: null, nonGaapEps: null, fcfB: null, yoyRevGrowthPct: 11.0 },
  { id: 'Q4 FY24', quarter: 'Q4', fiscalYear: 'FY2024', periodEnded: 'Jan 31, 2024', revenueB: 9.29, netIncomeB: 1.45, operatingIncomeB: null, gaapEps: null, nonGaapEps: null, fcfB: null, yoyRevGrowthPct: 11.0 },

  { id: 'Q1 FY25', quarter: 'Q1', fiscalYear: 'FY2025', periodEnded: 'Apr 30, 2024', revenueB: 9.13, netIncomeB: 1.53, operatingIncomeB: null, gaapEps: null, nonGaapEps: null, fcfB: null, yoyRevGrowthPct: 10.7 },
  { id: 'Q2 FY25', quarter: 'Q2', fiscalYear: 'FY2025', periodEnded: 'Jul 31, 2024', revenueB: 9.32, netIncomeB: 1.43, operatingIncomeB: null, gaapEps: null, nonGaapEps: null, fcfB: null, yoyRevGrowthPct: 8.4 },
  { id: 'Q3 FY25', quarter: 'Q3', fiscalYear: 'FY2025', periodEnded: 'Oct 31, 2024', revenueB: 9.44, netIncomeB: 1.53, operatingIncomeB: null, gaapEps: null, nonGaapEps: null, fcfB: null, yoyRevGrowthPct: 8.3 },
  { id: 'Q4 FY25', quarter: 'Q4', fiscalYear: 'FY2025', periodEnded: 'Jan 31, 2025', revenueB: 9.99, netIncomeB: 1.71, operatingIncomeB: null, gaapEps: null, nonGaapEps: null, fcfB: null, yoyRevGrowthPct: 7.5 },

  { id: 'Q1 FY26', quarter: 'Q1', fiscalYear: 'FY2026', periodEnded: 'Apr 30, 2025', revenueB: 9.83, netIncomeB: 1.54, operatingIncomeB: 1.94, gaapEps: 1.81, nonGaapEps: 2.58, fcfB: 6.3, yoyRevGrowthPct: 7.7 },
  { id: 'Q2 FY26', quarter: 'Q2', fiscalYear: 'FY2026', periodEnded: 'Jul 31, 2025', revenueB: 10.24, netIncomeB: 1.9, operatingIncomeB: 2.33, gaapEps: 1.61, nonGaapEps: 2.91, fcfB: 0.61, yoyRevGrowthPct: 9.9 },
  { id: 'Q3 FY26', quarter: 'Q3', fiscalYear: 'FY2026', periodEnded: 'Oct 31, 2025', revenueB: 10.26, netIncomeB: 2.1, operatingIncomeB: 2.15, gaapEps: 2.15, nonGaapEps: 3.25, fcfB: 2.18, yoyRevGrowthPct: 8.7 },
  { id: 'Q4 FY26', quarter: 'Q4', fiscalYear: 'FY2026', periodEnded: 'Jan 31, 2026', revenueB: 11.2, netIncomeB: 1.9, operatingIncomeB: 1.87, gaapEps: 2.14, nonGaapEps: 3.81, fcfB: 5.3, yoyRevGrowthPct: 12.1 },

  { id: 'Q1 FY27', quarter: 'Q1', fiscalYear: 'FY2027 (YTD)', periodEnded: 'Apr 30, 2026', revenueB: 11.1, netIncomeB: 2.1, operatingIncomeB: 2.35, gaapEps: 2.42, nonGaapEps: 3.88, fcfB: 6.6, yoyRevGrowthPct: 12.9 },
  { id: 'Q2 FY27', quarter: 'Q2', fiscalYear: 'FY2027 (YTD)', periodEnded: 'Jul 31, 2026', revenueB: 11.3, netIncomeB: 3.5, operatingIncomeB: 2.33, gaapEps: 4.29, nonGaapEps: 5.9, fcfB: 1.1, yoyRevGrowthPct: 10.4, note: 'Includes $2.61B non-operating unrealized strategic investment gain' },
  { id: 'Q3 FY27', quarter: 'Q3', fiscalYear: 'FY2027 (YTD)', periodEnded: 'Oct 31, 2026', revenueB: 11.6, netIncomeB: 2.0, operatingIncomeB: 2.66, gaapEps: 2.47, nonGaapEps: 4.14, fcfB: 1.5, yoyRevGrowthPct: 13.1, note: 'Record 36.4% Non-GAAP operating margin' }
];

/**
 * Disaggregated Revenue by Service Offerings / Clouds (USD in Millions, FY2022–FY2026 10-K)
 * Note: In FY2026, Salesforce updated cloud branding to incorporate Agentforce.
 */
export const SEGMENT_REVENUE_BY_YEAR = {
  FY2022: [
    { name: 'Service Cloud', shortName: 'Service', revenueM: 6474, color: '#00A1E0' },
    { name: 'Sales Cloud', shortName: 'Sales', revenueM: 5989, color: '#2563EB' },
    { name: 'Platform & Other (incl. Slack)', shortName: 'Platform & Slack', revenueM: 4509, color: '#7C3AED' },
    { name: 'Marketing & Commerce', shortName: 'Mktg & Commerce', revenueM: 3902, color: '#A855F7' },
    { name: 'Data (Integration & Analytics)', shortName: 'Integration & Analytics', revenueM: 3783, color: '#22D3EE' },
    { name: 'Professional Services & Other', shortName: 'Prof. Services', revenueM: 1835, color: '#64748B' }
  ],
  FY2023: [
    { name: 'Service Cloud', shortName: 'Service', revenueM: 7477, color: '#00A1E0' },
    { name: 'Sales Cloud', shortName: 'Sales', revenueM: 6864, color: '#2563EB' },
    { name: 'Platform & Other (incl. Slack)', shortName: 'Platform & Slack', revenueM: 5892, color: '#7C3AED' },
    { name: 'Integration & Analytics (MuleSoft/Tableau)', shortName: 'Integration & Analytics', revenueM: 4821, color: '#22D3EE' },
    { name: 'Marketing & Commerce', shortName: 'Mktg & Commerce', revenueM: 4635, color: '#A855F7' },
    { name: 'Professional Services & Other', shortName: 'Prof. Services', revenueM: 1663, color: '#64748B' }
  ],
  FY2024: [
    { name: 'Service Cloud', shortName: 'Service', revenueM: 8235, color: '#00A1E0' },
    { name: 'Sales Cloud', shortName: 'Sales', revenueM: 7654, color: '#2563EB' },
    { name: 'Platform & Other (incl. Slack)', shortName: 'Platform & Slack', revenueM: 6616, color: '#7C3AED' },
    { name: 'Integration & Analytics (MuleSoft/Tableau)', shortName: 'Integration & Analytics', revenueM: 5431, color: '#22D3EE' },
    { name: 'Marketing & Commerce', shortName: 'Mktg & Commerce', revenueM: 5043, color: '#A855F7' },
    { name: 'Professional Services & Other', shortName: 'Prof. Services', revenueM: 1878, color: '#64748B' }
  ],
  FY2025: [
    { name: 'Service Cloud', shortName: 'Service', revenueM: 9052, color: '#00A1E0' },
    { name: 'Sales Cloud', shortName: 'Sales', revenueM: 8323, color: '#2563EB' },
    { name: 'Platform & Other (incl. Slack)', shortName: 'Platform & Slack', revenueM: 7253, color: '#7C3AED' },
    { name: 'Integration & Analytics (MuleSoft/Tableau)', shortName: 'Integration & Analytics', revenueM: 5781, color: '#22D3EE' },
    { name: 'Marketing & Commerce', shortName: 'Mktg & Commerce', revenueM: 5283, color: '#A855F7' },
    { name: 'Professional Services & Other', shortName: 'Prof. Services', revenueM: 2203, color: '#64748B' }
  ],
  FY2026: [
    { name: 'Agentforce Service (Service Cloud)', shortName: 'Agentforce Service', revenueM: 9818, color: '#00A1E0' },
    { name: 'Agentforce Sales (Sales Cloud)', shortName: 'Agentforce Sales', revenueM: 9028, color: '#2563EB' },
    { name: 'Agentforce 360 Platform, Slack & Other', shortName: 'Platform & Slack', revenueM: 8882, color: '#7C3AED', note: 'Includes $388M from Informatica acquisition (+23% YoY segment growth)' },
    { name: 'Agentforce Integration & Analytics', shortName: 'Integration & Analytics', revenueM: 6232, color: '#22D3EE' },
    { name: 'Agentforce Marketing & Commerce', shortName: 'Mktg & Commerce', revenueM: 5428, color: '#A855F7' },
    { name: 'Professional Services & Other', shortName: 'Prof. Services', revenueM: 2137, color: '#64748B' }
  ]
};

/**
 * Geographic Revenue Breakdown (USD in Millions, FY2022–FY2026 10-K)
 */
export const GEOGRAPHIC_REVENUE_BY_YEAR = {
  FY2022: [
    { region: 'Americas', revenueM: 17983, sharePct: 67.9, color: '#2563EB' },
    { region: 'Europe (EMEA)', revenueM: 6016, sharePct: 22.7, color: '#7C3AED' },
    { region: 'Asia Pacific (APAC)', revenueM: 2493, sharePct: 9.4, color: '#00A1E0' }
  ],
  FY2023: [
    { region: 'Americas', revenueM: 21248, sharePct: 67.8, color: '#2563EB' },
    { region: 'Europe (EMEA)', revenueM: 7163, sharePct: 22.8, color: '#7C3AED' },
    { region: 'Asia Pacific (APAC)', revenueM: 2941, sharePct: 9.4, color: '#00A1E0' }
  ],
  FY2024: [
    { region: 'Americas', revenueM: 23289, sharePct: 66.8, color: '#2563EB' },
    { region: 'Europe (EMEA)', revenueM: 8128, sharePct: 23.3, color: '#7C3AED' },
    { region: 'Asia Pacific (APAC)', revenueM: 3440, sharePct: 9.9, color: '#00A1E0' }
  ],
  FY2025: [
    { region: 'Americas', revenueM: 25143, sharePct: 66.4, color: '#2563EB' },
    { region: 'Europe (EMEA)', revenueM: 8891, sharePct: 23.5, color: '#7C3AED' },
    { region: 'Asia Pacific (APAC)', revenueM: 3861, sharePct: 10.2, color: '#00A1E0' }
  ],
  FY2026: [
    { region: 'Americas', revenueM: 27193, sharePct: 65.5, color: '#2563EB', q3Fy27YoY: '+13% YoY (Q3 FY27)' },
    { region: 'Europe (EMEA)', revenueM: 10017, sharePct: 24.1, color: '#7C3AED', q3Fy27YoY: '+15% YoY (Q3 FY27)' },
    { region: 'Asia Pacific (APAC)', revenueM: 4315, sharePct: 10.4, color: '#00A1E0', q3Fy27YoY: '+11% YoY (Q3 FY27)' }
  ]
};

/**
 * Stock Performance & Capital Return Snapshot (Mid-December 2026)
 */
export const STOCK_OVERVIEW = {
  asOf: 'Mid-December 2026',
  currentPriceRange: '$174.77 – $180.21',
  referencePrice: 177.5,
  high52W: 269.11,
  low52W: 146.32,
  marketCapRange: '$139B – $146B',
  marketCapMidB: 142.5,
  sharesOutstandingRange: '796M – 823M',
  institutionalOwnershipPct: 83.5,
  publicInsiderOtherPct: 16.5,
  quarterlyDividendPerShare: 0.44,
  fy26DividendsPaidB: 1.6,
  fy26ShareRepurchasesB: 12.7,
  buybackAuthorizationB: 50.0,
  march2026AsrB: 25.0
};

/**
 * Monthly Share Price History (Calendar Year 2026, USD)
 */
export const STOCK_PRICE_2026 = [
  { month: 'Jan 2026', price: 212.29, adjusted: 210.84, fiscalNote: 'Q4 FY26 Close' },
  { month: 'Feb 2026', price: 194.79, adjusted: 193.46, fiscalNote: 'FY26 10-K Window' },
  { month: 'Mar 2026', price: 186.67, adjusted: 185.4, fiscalNote: '$25B ASR Announced' },
  { month: 'Apr 2026', price: 176.53, adjusted: 175.77, fiscalNote: 'Q1 FY27 End' },
  { month: 'May 2026', price: 191.1, adjusted: 190.27, fiscalNote: 'Q1 FY27 Beat' },
  { month: 'Jun 2026', price: 156.66, adjusted: 156.38, fiscalNote: 'Software Pullback' },
  { month: 'Jul 2026', price: 184.02, adjusted: 183.7, fiscalNote: 'Q2 FY27 End' },
  { month: 'Aug 2026', price: 257.54, adjusted: 257.09, fiscalNote: 'Q2 FY27 Earnings Rally' },
  { month: 'Sep 2026', price: 229.57, adjusted: 229.57, fiscalNote: 'Dreamforce Cycle' },
  { month: 'Oct 2026', price: 229.17, adjusted: 229.17, fiscalNote: 'Q3 FY27 End' },
  { month: 'Nov 2026', price: 195.6, adjusted: 195.6, fiscalNote: 'Q3 FY27 Reporting' },
  { month: 'Dec 2026*', price: 177.5, adjusted: 177.5, fiscalNote: 'Mid-Dec Range $174.77–$180.21' }
];

/**
 * Top Institutional Shareholders (SEC Form 13F Filings, 2026)
 * Midpoint percentages used for visualization; reported ranges preserved in displayRange.
 */
export const INSTITUTIONAL_INVESTORS = [
  { rank: 1, name: 'The Vanguard Group, Inc.', ownershipPct: 10.55, displayRange: '10.2% – 10.9%', sharesM: '~89.8M', category: 'Passive Index / Institutional', vehicle: 'Vanguard 500 & Total Stock Market ETFs' },
  { rank: 2, name: 'BlackRock, Inc.', ownershipPct: 8.75, displayRange: '8.6% – 8.9%', sharesM: '~72.0M', category: 'Passive Index / Asset Mgr', vehicle: 'iShares Core S&P 500 & Institutional' },
  { rank: 3, name: 'State Street Global Advisors', ownershipPct: 5.65, displayRange: '5.3% – 6.0%', sharesM: '~43.9M', category: 'Passive Index / ETF', vehicle: 'SPDR S&P 500 ETF Trust (SPY)' },
  { rank: 4, name: 'Geode Capital Management, LLC', ownershipPct: 2.4, displayRange: '~2.4%', sharesM: '~19.8M', category: 'Index Sub-Advisor', vehicle: 'Fidelity & Institutional Index Funds' },
  { rank: 5, name: 'Harris Associates L.P.', ownershipPct: 1.85, displayRange: '1.8% – 1.9%', sharesM: '13F Disclosed', category: 'Active Value Manager', vehicle: 'Oakmark Funds & Institutional' },
  { rank: 6, name: 'Capital World Investors', ownershipPct: 1.6, displayRange: '1.5% – 1.7%', sharesM: '13F Disclosed', category: 'Active Institutional', vehicle: 'Capital Group / American Funds' },
  { rank: 7, name: 'Bank of America / Morgan Stanley', ownershipPct: 1.55, displayRange: '1.5% – 1.6%', sharesM: '13F Disclosed', category: 'Brokerage & Wealth Mgmt', vehicle: 'Institutional & Advisory Accounts' },
  { rank: 8, name: 'T. Rowe Price Associates', ownershipPct: 1.35, displayRange: '1.3% – 1.4%', sharesM: '13F Disclosed', category: 'Active Growth Manager', vehicle: 'T. Rowe Price Institutional Funds' },
  { rank: 9, name: 'FMR LLC (Fidelity Investments)', ownershipPct: 1.25, displayRange: '1.2% – 1.3%', sharesM: '13F Disclosed', category: 'Mutual Fund & Index', vehicle: 'Fidelity 500 Index & Growth Funds' },
  { rank: 10, name: 'Norges Bank / UBS Asset Mgmt', ownershipPct: 1.1, displayRange: '1.0% – 1.2%', sharesM: '13F Disclosed', category: 'Sovereign / Global Asset Mgr', vehicle: 'Global Sovereign & Institutional Pools' }
];

/**
 * Competitor Comparison (Approximate TTM / Latest Reported 2026 Public Figures)
 */
export const COMPETITORS = [
  {
    company: 'Salesforce',
    ticker: 'CRM',
    focus: 'Enterprise CRM, Agentic AI & Data 360',
    annualRevenueB: 45.0,
    revenueLabel: '~$45B run-rate ($41.53B FY26)',
    marketCapB: 143,
    marketCapLabel: '~$139B – $160B',
    gaapOpMarginPct: 22.8,
    nonGaapOpMarginPct: 36.4,
    isTarget: true
  },
  {
    company: 'Microsoft',
    ticker: 'MSFT',
    focus: 'Cloud Infrastructure (Azure), M365 & Dynamics 365',
    annualRevenueB: 270.0,
    revenueLabel: '~$270B+',
    marketCapB: 3700,
    marketCapLabel: '~$3.5T – $3.9T',
    gaapOpMarginPct: 47.0,
    nonGaapOpMarginPct: 47.0,
    isTarget: false
  },
  {
    company: 'Oracle',
    ticker: 'ORCL',
    focus: 'OCI Cloud Infrastructure, Fusion ERP & NetSuite',
    annualRevenueB: 67.0,
    revenueLabel: '~$67B',
    marketCapB: 340,
    marketCapLabel: '~$320B – $360B',
    gaapOpMarginPct: 31.4,
    nonGaapOpMarginPct: null,
    isTarget: false
  },
  {
    company: 'SAP',
    ticker: 'SAP',
    focus: 'Enterprise ERP, Supply Chain & Business AI',
    annualRevenueB: 38.0,
    revenueLabel: '~$38B+ (€35B+)',
    marketCapB: 250,
    marketCapLabel: '~$220B – $280B',
    gaapOpMarginPct: 28.5,
    nonGaapOpMarginPct: 30.0,
    isTarget: false
  },
  {
    company: 'ServiceNow',
    ticker: 'NOW',
    focus: 'ITSM, Enterprise Workflow & AI Orchestration',
    annualRevenueB: 15.0,
    revenueLabel: '~$15B+',
    marketCapB: 162,
    marketCapLabel: '~$160B – $165B',
    gaapOpMarginPct: 12.0,
    nonGaapOpMarginPct: 32.5,
    isTarget: false
  },
  {
    company: 'HubSpot',
    ticker: 'HUBS',
    focus: 'SMB & Mid-Market CRM & Marketing Automation',
    annualRevenueB: 3.6,
    revenueLabel: '~$3.6B',
    marketCapB: 27.5,
    marketCapLabel: '~$25B – $30B',
    gaapOpMarginPct: 5.0,
    nonGaapOpMarginPct: 22.6,
    isTarget: false
  }
];

/**
 * Products, Services & Future Growth Opportunities (Verified FY26 10-K & FY27 Disclosures)
 */
export const PRODUCTS_AND_SERVICES = [
  {
    name: 'Agentforce Service & Sales',
    revenueFY26: '$18.85B combined',
    description: 'Flagship CRM applications ($9.82B Service + $9.03B Sales) enhanced with autonomous AI agents and Max editions.'
  },
  {
    name: 'Agentforce 360 Platform & Slack',
    revenueFY26: '$8.88B (+23% YoY)',
    description: 'Low-code/AI app platform, Slack conversational work OS, and newly integrated Informatica MDM/ETL infrastructure.'
  },
  {
    name: 'Integration & Analytics (MuleSoft & Tableau)',
    revenueFY26: '$6.23B',
    description: 'API connectivity, enterprise data orchestration, and visual business intelligence across hybrid cloud estates.'
  },
  {
    name: 'Marketing & Commerce',
    revenueFY26: '$5.43B',
    description: 'Omnichannel customer engagement, personalization, and B2B/B2C digital commerce experiences.'
  }
];

export const GROWTH_OPPORTUNITIES = [
  {
    title: 'Agentforce Autonomous AI',
    metric: '$800M ARR',
    badge: '+169% YoY (FY26)',
    summary: 'Rapid enterprise production rollouts (including Southwest Airlines, Siemens, and SharkNinja) driving seat upgrades and consumption credits.'
  },
  {
    title: 'Data 360 Hyperscale Grounding',
    metric: '112T Records',
    badge: 'Ingested in FY26',
    summary: 'Unified zero-copy data foundation providing governed real-time customer context required for accurate enterprise AI agents.'
  },
  {
    title: 'Informatica Integration',
    metric: '$9.6B Deal',
    badge: 'Closed Nov 2025',
    summary: 'Contributed ~$400M in partial FY26 revenue; embeds enterprise ETL and Master Data Management natively into the Salesforce stack.'
  },
  {
    title: 'Operating Leverage & Capital Returns',
    metric: '36.4% Margin',
    badge: 'Q3 FY27 Non-GAAP Record',
    summary: 'Sustained margin expansion paired with a $50B share repurchase authorization ($25B ASR in Mar 2026) and growing quarterly dividend ($0.44/sh).'
  }
];

/**
 * Verified Founders, Co-founders, Board Members & Institutional/Angel Investors
 * associated with the companies in this dashboard.
 * Unverified profiles are explicitly set to null ("Profile not verified").
 */
export const FOUNDERS_AND_INVESTORS = [
  {
    id: 'marc-benioff',
    name: 'Marc Benioff',
    designation: 'Chair, CEO & Co-Founder',
    company: 'Salesforce',
    category: 'Company Founder',
    linkedinUrl: null
  },
  {
    id: 'parker-harris',
    name: 'Parker Harris',
    designation: 'Co-Founder & CTO',
    company: 'Salesforce',
    category: 'Company Co-founder',
    linkedinUrl: null
  },
  {
    id: 'bret-taylor',
    name: 'Bret Taylor',
    designation: 'Former Co-CEO & Board Leader',
    company: 'Salesforce',
    category: 'Board Member',
    linkedinUrl: 'https://www.linkedin.com/in/brettaylor/'
  },
  {
    id: 'larry-fink',
    name: 'Larry Fink',
    designation: 'Chairman & CEO',
    company: 'BlackRock',
    category: 'Institutional Investor',
    linkedinUrl: 'https://www.linkedin.com/in/larry-fink-blackrock'
  },
  {
    id: 'salim-ramji',
    name: 'Salim Ramji',
    designation: 'Chief Executive Officer',
    company: 'Vanguard',
    category: 'Institutional Investor',
    linkedinUrl: 'https://www.linkedin.com/in/salim-ramji'
  },
  {
    id: 'satya-nadella',
    name: 'Satya Nadella',
    designation: 'Chairman & CEO',
    company: 'Microsoft',
    category: 'Board Member',
    linkedinUrl: 'https://www.linkedin.com/in/satyanadella'
  },
  {
    id: 'bill-gates',
    name: 'Bill Gates',
    designation: 'Co-Founder & Technology Advisor',
    company: 'Microsoft',
    category: 'Company Co-founder',
    linkedinUrl: 'https://www.linkedin.com/in/williamhgates'
  },
  {
    id: 'larry-ellison',
    name: 'Larry Ellison',
    designation: 'Co-Founder, Executive Chairman & CTO',
    company: 'Oracle',
    category: 'Company Co-founder',
    linkedinUrl: 'https://www.linkedin.com/in/larryellison'
  },
  {
    id: 'safra-catz',
    name: 'Safra Catz',
    designation: 'Executive Vice Chair',
    company: 'Oracle',
    category: 'Board Member',
    linkedinUrl: 'https://www.linkedin.com/in/safracatz'
  },
  {
    id: 'christian-klein',
    name: 'Christian Klein',
    designation: 'Chief Executive Officer',
    company: 'SAP',
    category: 'Board Member',
    linkedinUrl: 'https://www.linkedin.com/in/christiankleinsap'
  },
  {
    id: 'bill-mcdermott',
    name: 'Bill McDermott',
    designation: 'Chairman & CEO',
    company: 'ServiceNow',
    category: 'Board Member',
    linkedinUrl: 'https://www.linkedin.com/in/billmcdermott1'
  },
  {
    id: 'yamini-rangan',
    name: 'Yamini Rangan',
    designation: 'Chief Executive Officer',
    company: 'HubSpot',
    category: 'Board Member',
    linkedinUrl: 'https://www.linkedin.com/in/yamini-rangan'
  },
  {
    id: 'brian-halligan',
    name: 'Brian Halligan',
    designation: 'Co-Founder & Executive Chair',
    company: 'HubSpot',
    category: 'Company Co-founder',
    linkedinUrl: 'https://www.linkedin.com/in/brianhalligan'
  },
  {
    id: 'dharmesh-shah',
    name: 'Dharmesh Shah',
    designation: 'Co-Founder, CTO & Angel Investor',
    company: 'HubSpot',
    category: 'Angel Investor',
    linkedinUrl: 'https://www.linkedin.com/in/dharmesh'
  }
];
