import React from 'react';
import {
  DollarSign,
  TrendingUp,
  Briefcase,
  Building2,
  Scale,
  Coins,
  Percent,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area } from 'recharts';
import {
  formatBillionsFromMillions,
  formatCurrency,
  formatPercent
} from '../utils/formatters';

function buildSparkline(annualData, field) {
  return annualData.map((row) => ({
    fy: row.fiscalYear,
    val: row[field] ?? 0
  }));
}

function calcDelta(current, previous) {
  if (!previous || previous === 0 || current === null || current === undefined) return null;
  return ((current - previous) / Math.abs(previous)) * 100;
}

export function KpiSection({ annualData, selectedYearData, previousYearData, searchQuery }) {
  const kpis = [
    {
      id: 'total-revenue',
      title: 'Total Revenue',
      value: formatBillionsFromMillions(selectedYearData.revenueM),
      subtext: `${selectedYearData.fiscalYear} (Ended ${selectedYearData.periodEnded})`,
      delta: selectedYearData.revenueGrowthPct,
      deltaLabel: 'YoY',
      icon: DollarSign,
      accent: 'from-sky-500 to-blue-600',
      stroke: '#38BDF8',
      sparkData: buildSparkline(annualData, 'revenueM')
    },
    {
      id: 'net-profit',
      title: 'Net Profit (GAAP)',
      value: formatBillionsFromMillions(selectedYearData.netIncomeM),
      subtext: `GAAP Net Income (${selectedYearData.fiscalYear})`,
      delta: selectedYearData.netIncomeGrowthPct,
      deltaLabel: 'YoY',
      icon: TrendingUp,
      accent: 'from-emerald-400 to-cyan-500',
      stroke: '#10B981',
      sparkData: buildSparkline(annualData, 'netIncomeM')
    },
    {
      id: 'operating-income',
      title: 'Operating Income',
      value: formatBillionsFromMillions(selectedYearData.operatingIncomeM),
      subtext: `GAAP Op. Margin ${selectedYearData.operatingMarginPct}%`,
      delta: previousYearData
        ? calcDelta(selectedYearData.operatingIncomeM, previousYearData.operatingIncomeM)
        : null,
      deltaLabel: 'YoY',
      icon: Briefcase,
      accent: 'from-blue-500 to-indigo-600',
      stroke: '#60A5FA',
      sparkData: buildSparkline(annualData, 'operatingIncomeM')
    },
    {
      id: 'diluted-eps',
      title: 'Earnings Per Share (EPS)',
      value: formatCurrency(selectedYearData.dilutedEps),
      subtext: selectedYearData.nonGaapEps
        ? `Diluted GAAP | Non-GAAP $${selectedYearData.nonGaapEps.toFixed(2)}`
        : `Diluted GAAP EPS (${selectedYearData.fiscalYear})`,
      delta: previousYearData
        ? calcDelta(selectedYearData.dilutedEps, previousYearData.dilutedEps)
        : null,
      deltaLabel: 'YoY',
      icon: Coins,
      accent: 'from-purple-500 to-fuchsia-500',
      stroke: '#A855F7',
      sparkData: buildSparkline(annualData, 'dilutedEps')
    },
    {
      id: 'total-assets',
      title: 'Total Assets',
      value: formatBillionsFromMillions(selectedYearData.totalAssetsM),
      subtext: `Balance Sheet as of ${selectedYearData.periodEnded}`,
      delta: previousYearData
        ? calcDelta(selectedYearData.totalAssetsM, previousYearData.totalAssetsM)
        : null,
      deltaLabel: 'YoY',
      icon: Building2,
      accent: 'from-cyan-400 to-blue-600',
      stroke: '#22D3EE',
      sparkData: buildSparkline(annualData, 'totalAssetsM')
    },
    {
      id: 'total-liabilities',
      title: 'Total Liabilities',
      value: formatBillionsFromMillions(selectedYearData.totalLiabilitiesM),
      subtext: `Equity ${formatBillionsFromMillions(selectedYearData.shareholdersEquityM)}`,
      delta: previousYearData
        ? calcDelta(selectedYearData.totalLiabilitiesM, previousYearData.totalLiabilitiesM)
        : null,
      deltaLabel: 'YoY',
      icon: Scale,
      accent: 'from-amber-400 to-orange-500',
      stroke: '#F59E0B',
      sparkData: buildSparkline(annualData, 'totalLiabilitiesM')
    },
    {
      id: 'profit-margin',
      title: 'Net Profit Margin',
      value: formatPercent(selectedYearData.netMarginPct, 2),
      subtext: `Gross Margin ${selectedYearData.grossMarginPct}% (Derived)`,
      delta: previousYearData
        ? selectedYearData.netMarginPct - previousYearData.netMarginPct
        : null,
      deltaLabel: 'pts',
      icon: Percent,
      accent: 'from-indigo-500 to-purple-600',
      stroke: '#818CF8',
      sparkData: buildSparkline(annualData, 'netMarginPct')
    },
    {
      id: 'revenue-growth',
      title: 'Revenue Growth %',
      value:
        selectedYearData.revenueGrowthPct !== null
          ? formatPercent(selectedYearData.revenueGrowthPct, 2, true)
          : 'Base Year',
      subtext: previousYearData
        ? `vs. ${previousYearData.fiscalYear} (${formatBillionsFromMillions(previousYearData.revenueM)})`
        : 'FY2022 5-Year Baseline',
      delta:
        previousYearData && previousYearData.revenueGrowthPct !== null && selectedYearData.revenueGrowthPct !== null
          ? selectedYearData.revenueGrowthPct - previousYearData.revenueGrowthPct
          : null,
      deltaLabel: 'pts',
      icon: ArrowUpRight,
      accent: 'from-blue-600 to-violet-600',
      stroke: '#3B82F6',
      sparkData: buildSparkline(annualData, 'revenueGrowthPct')
    }
  ];

  const query = searchQuery.trim().toLowerCase();
  const filteredKpis = query
    ? kpis.filter(
        (k) =>
          k.title.toLowerCase().includes(query) ||
          k.subtext.toLowerCase().includes(query) ||
          k.value.toLowerCase().includes(query)
      )
    : kpis;

  if (filteredKpis.length === 0) return null;

  return (
    <section aria-labelledby="kpi-heading" className="animate-slide-up">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <h2 id="kpi-heading" className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
            Executive Financial KPIs — <span className="gradient-text">{selectedYearData.fiscalYear}</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            SEC Form 10-K Consolidated Figures · Fiscal Year Ended {selectedYearData.periodEnded}
          </p>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-blue-500/10 text-sky-600 dark:text-sky-400 border border-blue-500/20">
          GAAP Reported + Derived Ratios
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {filteredKpis.map((kpi) => {
          const Icon = kpi.icon;
          const hasDelta = kpi.delta !== null && kpi.delta !== undefined && !Number.isNaN(kpi.delta);
          const isPositive = hasDelta && kpi.delta >= 0;

          return (
            <div key={kpi.id} className="glass-card-hover rounded-2xl p-5 relative overflow-hidden group">
              <div
                className={`absolute -right-8 -top-8 w-24 h-24 rounded-full bg-gradient-to-br ${kpi.accent} opacity-10 group-hover:opacity-20 blur-xl transition-opacity`}
              />

              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${kpi.accent} flex items-center justify-center text-white shadow-sm`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{kpi.title}</span>
                </div>

                {hasDelta && (
                  <span
                    className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold ${
                      isPositive
                        ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                        : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {isPositive ? '+' : ''}
                    {kpi.delta.toFixed(1)}
                    {kpi.deltaLabel === 'pts' ? ' pts' : '%'}
                  </span>
                )}
              </div>

              <div className="mt-4 flex items-end justify-between gap-2">
                <div>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight tabular-nums text-slate-900 dark:text-white">
                    {kpi.value}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{kpi.subtext}</p>
                </div>

                <div className="w-20 h-11 shrink-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={kpi.sparkData}>
                      <defs>
                        <linearGradient id={`grad-${kpi.id}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={kpi.stroke} stopOpacity={0.45} />
                          <stop offset="100%" stopColor={kpi.stroke} stopOpacity={0.0} />
                        </linearGradient>
                      </defs>
                      <Area
                        type="monotone"
                        dataKey="val"
                        stroke={kpi.stroke}
                        strokeWidth={2}
                        fill={`url(#grad-${kpi.id})`}
                        isAnimationActive={false}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
