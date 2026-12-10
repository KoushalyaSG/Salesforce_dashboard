import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ComposedChart,
  Line,
  LineChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';
import { GlassTooltip } from './ChartTooltip';
import { formatMillions } from '../utils/formatters';

export function FinancialAnalyticsSection({
  annualData,
  quarterlyData,
  selectedYear,
  selectedQuarter,
  theme
}) {
  const [trendMode, setTrendMode] = useState('combined'); // combined | revenue | profit
  const [quarterScope, setQuarterScope] = useState('all'); // all | selected | fy26_27
  const [epsBasis, setEpsBasis] = useState('gaap'); // gaap | nonGaap

  const gridColor = theme === 'dark' ? 'rgba(51, 65, 85, 0.45)' : 'rgba(148, 163, 184, 0.3)';
  const axisColor = theme === 'dark' ? '#94A3B8' : '#475569';

  const annualBillions = useMemo(
    () =>
      annualData.map((d) => ({
        ...d,
        revenueB: Number((d.revenueM / 1000).toFixed(2)),
        netIncomeB: Number((d.netIncomeM / 1000).toFixed(2)),
        operatingIncomeB: Number((d.operatingIncomeM / 1000).toFixed(2)),
        costOfRevenueB: Number((d.costOfRevenueM / 1000).toFixed(2)),
        operatingExpensesB: Number((d.operatingExpensesM / 1000).toFixed(2)),
        totalExpensesB: Number((d.totalExpensesM / 1000).toFixed(2)),
        rdB: Number((d.rdExpenseM / 1000).toFixed(2)),
        smB: Number((d.smExpenseM / 1000).toFixed(2)),
        gaB: Number((d.gaExpenseM / 1000).toFixed(2)),
        assetsB: Number((d.totalAssetsM / 1000).toFixed(2)),
        liabilitiesB: Number((d.totalLiabilitiesM / 1000).toFixed(2)),
        equityB: Number((d.shareholdersEquityM / 1000).toFixed(2))
      })),
    [annualData]
  );

  const filteredQuarters = useMemo(() => {
    return quarterlyData.filter((q) => {
      if (selectedQuarter !== 'All' && q.quarter !== selectedQuarter) return false;
      if (quarterScope === 'selected') {
        return q.fiscalYear.startsWith(selectedYear);
      }
      if (quarterScope === 'fy26_27') {
        return q.fiscalYear === 'FY2026' || q.fiscalYear.startsWith('FY2027');
      }
      return true;
    });
  }, [quarterlyData, selectedQuarter, quarterScope, selectedYear]);

  const selectedExpenseRow = useMemo(
    () => annualData.find((d) => d.fiscalYear === selectedYear) || annualData[annualData.length - 1],
    [annualData, selectedYear]
  );

  return (
    <section aria-labelledby="analytics-heading" className="space-y-6 animate-slide-up">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="analytics-heading" className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
            Financial Analytics &amp; Performance Trends
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            5-Year Annual Trajectory (FY2022–FY2026) &amp; Quarterly Execution (Q1 FY24 – Q3 FY27)
          </p>
        </div>
      </div>

      {/* Row 1: 5-Year Revenue & Net Profit Trend + Revenue vs Expenses */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Card 1: 5-Year Revenue & Net Profit Trends */}
        <div className="glass-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                5-Year Revenue &amp; Profit Trajectory
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                SEC 10-K Annual GAAP ($ Billions · FY2022–FY2026)
              </p>
            </div>
            <div className="inline-flex rounded-xl p-1 bg-slate-200/70 dark:bg-navy-900/80 border border-slate-300/60 dark:border-slate-700/70">
              {[
                { key: 'combined', label: 'Combined' },
                { key: 'revenue', label: 'Revenue' },
                { key: 'profit', label: 'Net Profit' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setTrendMode(tab.key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                    trendMode === tab.key
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={annualBillions} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="revArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00A1E0" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="opArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="netArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="fiscalYear" stroke={axisColor} fontSize={12} tickLine={false} />
                <YAxis
                  stroke={axisColor}
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}B`}
                />
                <Tooltip
                  content={
                    <GlassTooltip
                      formatter={(val) => `$${Number(val).toFixed(2)}B`}
                    />
                  }
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                {(trendMode === 'combined' || trendMode === 'revenue') && (
                  <Area
                    type="monotone"
                    dataKey="revenueB"
                    name="Total Revenue"
                    stroke="#00A1E0"
                    strokeWidth={2.5}
                    fill="url(#revArea)"
                  />
                )}
                {trendMode === 'combined' && (
                  <Area
                    type="monotone"
                    dataKey="operatingIncomeB"
                    name="Operating Income"
                    stroke="#8B5CF6"
                    strokeWidth={2.2}
                    fill="url(#opArea)"
                  />
                )}
                {(trendMode === 'combined' || trendMode === 'profit') && (
                  <Area
                    type="monotone"
                    dataKey="netIncomeB"
                    name="Net Profit (GAAP)"
                    stroke="#10B981"
                    strokeWidth={2.5}
                    fill="url(#netArea)"
                  />
                )}
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Card 2: Revenue vs Expenses Comparison */}
        <div className="glass-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                Revenue vs. Cost &amp; Operating Expenses
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                5-Year Cost Structure ($ Billions) · {selectedYear} OpEx Breakdown Below
              </p>
            </div>
            <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-600 dark:text-purple-300 border border-purple-500/25">
              {selectedYear} OpEx: {formatMillions(selectedExpenseRow.operatingExpensesM)}
            </span>
          </div>

          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={annualBillions} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="fiscalYear" stroke={axisColor} fontSize={12} tickLine={false} />
                <YAxis
                  stroke={axisColor}
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}B`}
                />
                <Tooltip
                  content={
                    <GlassTooltip
                      formatter={(val) => `$${Number(val).toFixed(2)}B`}
                    />
                  }
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="revenueB" name="Total Revenue" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Bar
                  dataKey="costOfRevenueB"
                  name="Cost of Revenue"
                  stackId="exp"
                  fill="#00A1E0"
                  radius={[0, 0, 0, 0]}
                />
                <Bar
                  dataKey="operatingExpensesB"
                  name="Operating Expenses"
                  stackId="exp"
                  fill="#7C3AED"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Selected Year Expense Mix */}
          <div className="grid grid-cols-3 gap-2.5 mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800">
            <div className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-navy-900/70">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">R&amp;D ({selectedYear})</div>
              <div className="font-mono font-bold text-sm text-sky-600 dark:text-sky-400">
                {formatMillions(selectedExpenseRow.rdExpenseM)}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-navy-900/70">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">Marketing &amp; Sales</div>
              <div className="font-mono font-bold text-sm text-purple-600 dark:text-purple-400">
                {formatMillions(selectedExpenseRow.smExpenseM)}
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100/80 dark:bg-navy-900/70">
              <div className="text-[10px] text-slate-500 dark:text-slate-400">G&amp;A Expense</div>
              <div className="font-mono font-bold text-sm text-indigo-600 dark:text-indigo-400">
                {formatMillions(selectedExpenseRow.gaExpenseM)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Quarterly Financial Performance */}
      <div className="glass-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
              Quarterly Financial Performance (FY2024 – Q3 FY2027)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Verified GAAP Quarterly Revenue &amp; Net Income ($B) + EPS ({epsBasis === 'gaap' ? 'GAAP' : 'Non-GAAP'})
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl p-1 bg-slate-200/70 dark:bg-navy-900/80 border border-slate-300/60 dark:border-slate-700/70">
              {[
                { key: 'all', label: 'All (FY24–FY27)' },
                { key: 'fy26_27', label: 'FY26–FY27' },
                { key: 'selected', label: selectedYear }
              ].map((scope) => (
                <button
                  key={scope.key}
                  type="button"
                  onClick={() => setQuarterScope(scope.key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                    quarterScope === scope.key
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {scope.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setEpsBasis((b) => (b === 'gaap' ? 'nonGaap' : 'gaap'))}
              className="px-3 py-1.5 rounded-xl text-[11px] font-semibold bg-blue-500/15 text-sky-600 dark:text-sky-300 border border-blue-500/25 hover:bg-blue-500/25 transition"
            >
              EPS Line: {epsBasis === 'gaap' ? 'GAAP' : 'Non-GAAP (FY26–27)'}
            </button>
          </div>
        </div>

        <div className="h-80">
          {filteredQuarters.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 rounded-xl bg-slate-100/60 dark:bg-navy-900/50 border border-dashed border-slate-300 dark:border-slate-700">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                Quarterly breakdown is disclosed for FY2024 – Q3 FY2027
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                No quarterly series is loaded for {selectedYear} ({selectedQuarter}).
              </p>
              <button
                type="button"
                onClick={() => setQuarterScope('all')}
                className="mt-3 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition"
              >
                Show All Quarters (FY24–FY27)
              </button>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={filteredQuarters} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="id" stroke={axisColor} fontSize={11} tickLine={false} />
                <YAxis
                  yAxisId="left"
                  stroke={axisColor}
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}B`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#A855F7"
                  fontSize={12}
                  tickLine={false}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  content={
                    <GlassTooltip
                      formatter={(val, name) => {
                        if (val === null || val === undefined) return 'N/A';
                        return name.includes('EPS') ? `$${Number(val).toFixed(2)}` : `$${Number(val).toFixed(2)}B`;
                      }}
                    />
                  }
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar yAxisId="left" dataKey="revenueB" name="Quarterly Revenue ($B)" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Bar yAxisId="left" dataKey="netIncomeB" name="Quarterly Net Income ($B)" fill="#10B981" radius={[6, 6, 0, 0]} />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey={epsBasis === 'gaap' ? 'gaapEps' : 'nonGaapEps'}
                  name={epsBasis === 'gaap' ? 'Diluted GAAP EPS ($)' : 'Non-GAAP EPS ($)'}
                  stroke="#A855F7"
                  strokeWidth={2.5}
                  dot={{ r: 3.5, fill: '#A855F7' }}
                  connectNulls={false}
                />
              </ComposedChart>
            </ResponsiveContainer>
          )}
        </div>

        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-3">
          Note: Q2 FY27 GAAP Net Income ($3.50B) and EPS ($4.29) include a $2.61B non-operating unrealized gain on strategic investments. GAAP/Non-GAAP EPS lines appear for FY2026–Q3 FY2027 where disclosed in SEC Form 10-Q / quarterly releases.
        </p>
      </div>

      {/* Row 3: Profitability Analysis + YoY Growth Comparison + Balance Sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profitability Margins */}
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
            Profitability Margin Analysis
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Gross, Operating &amp; Net Margin % (FY2022–FY2026)
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={annualBillions} margin={{ top: 8, right: 10, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="fiscalYear" stroke={axisColor} fontSize={11} tickLine={false} />
                <YAxis stroke={axisColor} fontSize={11} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip content={<GlassTooltip formatter={(val) => `${Number(val).toFixed(2)}%`} />} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Line type="monotone" dataKey="grossMarginPct" name="Gross Margin" stroke="#38BDF8" strokeWidth={2.5} dot={{ r: 3.5 }} />
                <Line type="monotone" dataKey="operatingMarginPct" name="GAAP Op. Margin" stroke="#A855F7" strokeWidth={2.5} dot={{ r: 3.5 }} />
                <Line type="monotone" dataKey="netMarginPct" name="Net Profit Margin" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3.5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* YoY Growth Comparison */}
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
            Year-over-Year Growth Comparison
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Annual Revenue Growth % vs. Net Income Expansion
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={annualBillions.filter((d) => d.revenueGrowthPct !== null)}
                margin={{ top: 8, right: 10, left: -16, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="fiscalYear" stroke={axisColor} fontSize={11} tickLine={false} />
                <YAxis stroke={axisColor} fontSize={11} tickLine={false} tickFormatter={(v) => `${v}%`} />
                <Tooltip content={<GlassTooltip formatter={(val) => `${Number(val).toFixed(1)}%`} />} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="revenueGrowthPct" name="Revenue YoY %" fill="#00A1E0" radius={[6, 6, 0, 0]} />
                <Bar dataKey="operatingMarginPct" name="Operating Margin %" fill="#7C3AED" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Balance Sheet Assets vs Liabilities */}
        <div className="glass-card rounded-2xl p-5">
          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
            Assets, Liabilities &amp; Equity
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            SEC Form 10-K Balance Sheet ($ Billions)
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={annualBillions} margin={{ top: 8, right: 10, left: -14, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="fiscalYear" stroke={axisColor} fontSize={11} tickLine={false} />
                <YAxis stroke={axisColor} fontSize={11} tickLine={false} tickFormatter={(v) => `$${v}B`} />
                <Tooltip content={<GlassTooltip formatter={(val) => `$${Number(val).toFixed(2)}B`} />} />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Bar dataKey="assetsB" name="Total Assets" fill="#2563EB" radius={[6, 6, 0, 0]} />
                <Bar dataKey="liabilitiesB" name="Total Liabilities" fill="#F59E0B" radius={[6, 6, 0, 0]} />
                <Bar dataKey="equityB" name="Shareholders' Equity" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
