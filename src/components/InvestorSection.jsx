import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { TrendingUp, Landmark, Award, Layers } from 'lucide-react';
import { GlassTooltip } from './ChartTooltip';
import {
  STOCK_OVERVIEW,
  STOCK_PRICE_2026,
  INSTITUTIONAL_INVESTORS
} from '../data/salesforceData';

const OWNERSHIP_SPLIT = [
  { name: 'Institutional Investors', value: STOCK_OVERVIEW.institutionalOwnershipPct, color: '#2563EB' },
  { name: 'Insiders, Retail & Other Float', value: STOCK_OVERVIEW.publicInsiderOtherPct, color: '#7C3AED' }
];

export function InvestorSection({ searchQuery, theme }) {
  const [priceRange, setPriceRange] = useState('12M'); // 12M | 6M | 3M

  const gridColor = theme === 'dark' ? 'rgba(51, 65, 85, 0.45)' : 'rgba(148, 163, 184, 0.3)';
  const axisColor = theme === 'dark' ? '#94A3B8' : '#475569';

  const priceSeries = useMemo(() => {
    if (priceRange === '3M') return STOCK_PRICE_2026.slice(-3);
    if (priceRange === '6M') return STOCK_PRICE_2026.slice(-6);
    return STOCK_PRICE_2026;
  }, [priceRange]);

  const filteredInvestors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return INSTITUTIONAL_INVESTORS;
    const matched = INSTITUTIONAL_INVESTORS.filter(
      (inv) =>
        inv.name.toLowerCase().includes(q) ||
        inv.category.toLowerCase().includes(q) ||
        inv.vehicle.toLowerCase().includes(q)
    );
    return matched.length > 0 ? matched : INSTITUTIONAL_INVESTORS;
  }, [searchQuery]);

  const topFiveBarData = useMemo(
    () =>
      INSTITUTIONAL_INVESTORS.slice(0, 6).map((inv) => ({
        name: inv.name.replace(', Inc.', '').replace(', LLC', '').replace(' L.P.', ''),
        ownershipPct: inv.ownershipPct
      })),
    []
  );

  return (
    <section aria-labelledby="investor-heading" className="space-y-6 animate-slide-up">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="investor-heading" className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
            Investor Intelligence, Market Cap &amp; Ownership
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            NYSE: CRM Valuation Snapshot ({STOCK_OVERVIEW.asOf}) &amp; SEC Form 13F Institutional Filings
          </p>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-600 dark:text-purple-300 border border-purple-500/25">
          Institutional Ownership ~{STOCK_OVERVIEW.institutionalOwnershipPct}%
        </span>
      </div>

      {/* Market & Capital Return Top Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Share Price ({STOCK_OVERVIEW.asOf})</span>
            <TrendingUp className="w-4 h-4 text-sky-500" />
          </div>
          <div className="font-display font-extrabold text-2xl tabular-nums text-slate-900 dark:text-white mt-2">
            ~${STOCK_OVERVIEW.referencePrice.toFixed(2)}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Session range: {STOCK_OVERVIEW.currentPriceRange}
          </p>
        </div>

        <div className="glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Market Capitalization</span>
            <Landmark className="w-4 h-4 text-purple-500" />
          </div>
          <div className="font-display font-extrabold text-2xl tabular-nums text-slate-900 dark:text-white mt-2">
            ~${STOCK_OVERVIEW.marketCapMidB}B
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            Range: {STOCK_OVERVIEW.marketCapRange} ({STOCK_OVERVIEW.sharesOutstandingRange} shares)
          </p>
        </div>

        <div className="glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>52-Week Trading Range</span>
            <Layers className="w-4 h-4 text-cyan-500" />
          </div>
          <div className="font-display font-extrabold text-2xl tabular-nums text-slate-900 dark:text-white mt-2">
            ${STOCK_OVERVIEW.low52W.toFixed(2)} – ${STOCK_OVERVIEW.high52W.toFixed(2)}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            2026 Monthly High: $257.54 (Aug) · Low: $156.66 (Jun)
          </p>
        </div>

        <div className="glass-card-hover rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Capital Return Program</span>
            <Award className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="font-display font-extrabold text-2xl tabular-nums text-slate-900 dark:text-white mt-2">
            ${STOCK_OVERVIEW.buybackAuthorizationB}B Auth.
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
            ${STOCK_OVERVIEW.march2026AsrB}B ASR (Mar 26) · ${STOCK_OVERVIEW.quarterlyDividendPerShare}/sh Qtr Div.
          </p>
        </div>
      </div>

      {/* Stock Chart + Institutional Ownership Split */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Monthly Share Price Trend */}
        <div className="xl:col-span-2 glass-card rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                CRM Share Price Performance (Calendar Year 2026)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Monthly Closing Prices (USD) · *Dec 2026 reflects mid-month range midpoint
              </p>
            </div>
            <div className="inline-flex rounded-xl p-1 bg-slate-200/70 dark:bg-navy-900/80 border border-slate-300/60 dark:border-slate-700/70">
              {[
                { key: '3M', label: '3M' },
                { key: '6M', label: '6M' },
                { key: '12M', label: '2026 YTD' }
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setPriceRange(t.key)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                    priceRange === t.key
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={priceSeries} margin={{ top: 10, right: 12, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="stockGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.45} />
                    <stop offset="95%" stopColor="#7C3AED" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="month" stroke={axisColor} fontSize={11} tickLine={false} />
                <YAxis
                  stroke={axisColor}
                  fontSize={11}
                  tickLine={false}
                  domain={[130, 275]}
                  tickFormatter={(v) => `$${v}`}
                />
                <Tooltip
                  content={
                    <GlassTooltip
                      formatter={(val, name) =>
                        name.includes('Price') ? `$${Number(val).toFixed(2)}` : val
                      }
                    />
                  }
                />
                <Area
                  type="monotone"
                  dataKey="price"
                  name="CRM Share Price"
                  stroke="#38BDF8"
                  strokeWidth={2.5}
                  fill="url(#stockGrad)"
                  dot={{ r: 3.5, fill: '#38BDF8' }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Institutional Ownership Donut + Top Holders Bar */}
        <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
              Shareholding Structure
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Institutional Float Concentration (2026 13F Filings)
            </p>
          </div>

          <div className="h-48 relative my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={OWNERSHIP_SPLIT}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={76}
                  paddingAngle={4}
                  stroke="none"
                >
                  {OWNERSHIP_SPLIT.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<GlassTooltip formatter={(v) => `${Number(v).toFixed(1)}%`} />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-display font-extrabold text-xl text-slate-900 dark:text-white">
                {STOCK_OVERVIEW.institutionalOwnershipPct}%
              </span>
              <span className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Institutional
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800 text-xs">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
                Institutional Investors
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">~83% – 84%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-purple-600" />
                Insiders &amp; Public Float
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-white">~16% – 17%</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
              FY26 Buybacks: <strong className="text-slate-800 dark:text-slate-200">${STOCK_OVERVIEW.fy26ShareRepurchasesB}B</strong> · Dividends: <strong className="text-slate-800 dark:text-slate-200">${STOCK_OVERVIEW.fy26DividendsPaidB}B</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Institutional Investors Bar + Table */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <div className="xl:col-span-2 glass-card rounded-2xl p-5 sm:p-6">
          <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
            Top 6 Institutional Stakes (%)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
            Midpoint of reported 2026 SEC 13F ownership ranges
          </p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={topFiveBarData}
                margin={{ top: 4, right: 16, left: 10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                <XAxis
                  type="number"
                  stroke={axisColor}
                  fontSize={11}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={120}
                  stroke={axisColor}
                  fontSize={11}
                  tickLine={false}
                />
                <Tooltip content={<GlassTooltip formatter={(v) => `${Number(v).toFixed(2)}%`} />} />
                <Bar dataKey="ownershipPct" name="Ownership %" fill="#00A1E0" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="xl:col-span-3 glass-card rounded-2xl p-5 sm:p-6 overflow-hidden">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                Major Institutional Shareholders (SEC Form 13F)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Top 10 institutional positions across passive index &amp; active asset managers
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                  <th className="py-2.5 pr-3">#</th>
                  <th className="py-2.5 pr-3">Institution</th>
                  <th className="py-2.5 pr-3">Ownership</th>
                  <th className="py-2.5 pr-3">Est. Shares</th>
                  <th className="py-2.5 pr-3">Classification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                {filteredInvestors.map((inv) => (
                  <tr key={inv.rank} className="hover:bg-blue-500/5 transition">
                    <td className="py-2.5 pr-3 font-mono text-slate-400">{inv.rank}</td>
                    <td className="py-2.5 pr-3">
                      <div className="font-semibold text-slate-900 dark:text-white">{inv.name}</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{inv.vehicle}</div>
                    </td>
                    <td className="py-2.5 pr-3 font-mono font-semibold text-sky-600 dark:text-sky-400 whitespace-nowrap">
                      {inv.displayRange}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {inv.sharesM}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 whitespace-nowrap">
                        {inv.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
