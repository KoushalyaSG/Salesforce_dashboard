export function formatBillionsFromMillions(millions, decimals = 2) {
  if (millions === null || millions === undefined || Number.isNaN(millions)) return 'N/A';
  return `$${(millions / 1000).toFixed(decimals)}B`;
}

export function formatBillions(billions, decimals = 2) {
  if (billions === null || billions === undefined || Number.isNaN(billions)) return 'N/A';
  return `$${Number(billions).toFixed(decimals)}B`;
}

export function formatMillions(millions) {
  if (millions === null || millions === undefined || Number.isNaN(millions)) return 'N/A';
  return `$${Number(millions).toLocaleString('en-US')}M`;
}

export function formatCurrency(value, decimals = 2) {
  if (value === null || value === undefined || Number.isNaN(value)) return 'N/A';
  return `$${Number(value).toFixed(decimals)}`;
}

export function formatPercent(value, decimals = 2, showPlus = false) {
  if (value === null || value === undefined || Number.isNaN(value)) return 'Base Yr';
  const num = Number(value);
  const prefix = showPlus && num > 0 ? '+' : '';
  return `${prefix}${num.toFixed(decimals)}%`;
}

export function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function exportAnnualCsv(annualRows) {
  const headers = [
    'Fiscal Year',
    'Period Ended',
    'Total Revenue ($M)',
    'Cost of Revenue ($M)',
    'Operating Expenses ($M)',
    'Operating Income ($M)',
    'Net Income ($M)',
    'Diluted GAAP EPS ($)',
    'Total Assets ($M)',
    'Total Liabilities ($M)',
    'Gross Margin (%)',
    'Operating Margin (%)',
    'Net Profit Margin (%)',
    'Revenue Growth YoY (%)'
  ];

  const rows = annualRows.map((r) => [
    r.fiscalYear,
    `"${r.periodEnded}"`,
    r.revenueM,
    r.costOfRevenueM,
    r.operatingExpensesM,
    r.operatingIncomeM,
    r.netIncomeM,
    r.dilutedEps,
    r.totalAssetsM,
    r.totalLiabilitiesM,
    r.grossMarginPct,
    r.operatingMarginPct,
    r.netMarginPct,
    r.revenueGrowthPct ?? 'N/A'
  ]);

  const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
  downloadFile(csv, 'salesforce-crm-5yr-financials-FY22-FY26.csv', 'text/csv;charset=utf-8;');
}

export function exportQuarterlyCsv(quarterlyRows) {
  const headers = [
    'Period',
    'Fiscal Year',
    'Period Ended',
    'Revenue ($B)',
    'Operating Income ($B)',
    'Net Income ($B)',
    'GAAP Diluted EPS ($)',
    'Non-GAAP Diluted EPS ($)',
    'Free Cash Flow ($B)',
    'YoY Revenue Growth (%)'
  ];

  const rows = quarterlyRows.map((q) => [
    q.id,
    q.fiscalYear,
    `"${q.periodEnded}"`,
    q.revenueB,
    q.operatingIncomeB ?? 'N/A',
    q.netIncomeB,
    q.gaapEps ?? 'N/A',
    q.nonGaapEps ?? 'N/A',
    q.fcfB ?? 'N/A',
    q.yoyRevGrowthPct ?? 'N/A'
  ]);

  const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
  downloadFile(csv, 'salesforce-crm-quarterly-financials.csv', 'text/csv;charset=utf-8;');
}

export function exportFullReportJson(payload) {
  const json = JSON.stringify(payload, null, 2);
  downloadFile(json, 'salesforce-crm-financial-intelligence-report.json', 'application/json;charset=utf-8;');
}
