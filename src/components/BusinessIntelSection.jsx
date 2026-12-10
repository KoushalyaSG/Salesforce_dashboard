import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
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
import {
  Building2,
  MapPin,
  Users,
  Sparkles,
  Globe2,
  Package,
  Rocket
} from 'lucide-react';
import { GlassTooltip } from './ChartTooltip';
import {
  COMPANY_OVERVIEW,
  SEGMENT_REVENUE_BY_YEAR,
  GEOGRAPHIC_REVENUE_BY_YEAR,
  COMPETITORS,
  PRODUCTS_AND_SERVICES,
  GROWTH_OPPORTUNITIES
} from '../data/salesforceData';
import { formatBillionsFromMillions, formatMillions } from '../utils/formatters';

export function BusinessIntelSection({ selectedYear, searchQuery, theme }) {
  const [competitorMetric, setCompetitorMetric] = useState('gaapOpMarginPct'); // annualRevenueB | marketCapB | gaapOpMarginPct

  const gridColor = theme === 'dark' ? 'rgba(51, 65, 85, 0.45)' : 'rgba(148, 163, 184, 0.3)';
  const axisColor = theme === 'dark' ? '#94A3B8' : '#475569';

  const segments = SEGMENT_REVENUE_BY_YEAR[selectedYear] || SEGMENT_REVENUE_BY_YEAR.FY2026;
  const regions = GEOGRAPHIC_REVENUE_BY_YEAR[selectedYear] || GEOGRAPHIC_REVENUE_BY_YEAR.FY2026;

  const filteredCompetitors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return COMPETITORS;
    const matches = COMPETITORS.filter(
      (c) =>
        c.company.toLowerCase().includes(q) ||
        c.ticker.toLowerCase().includes(q) ||
        c.focus.toLowerCase().includes(q)
    );
    return matches.length > 0 ? matches : COMPETITORS;
  }, [searchQuery]);

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Company Overview & Financial Highlights */}
      <section aria-labelledby="overview-intel-heading" className="glass-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/25">
              <Building2 className="w-3.5 h-3.5" />
              Company Overview &amp; Highlights
            </div>
            <h2 id="overview-intel-heading" className="font-display font-bold text-xl text-slate-900 dark:text-white">
              {COMPANY_OVERVIEW.name} ({COMPANY_OVERVIEW.exchange}: {COMPANY_OVERVIEW.ticker})
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {COMPANY_OVERVIEW.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-sky-500" />
                {COMPANY_OVERVIEW.headquarters}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-purple-500" />
                {COMPANY_OVERVIEW.employees.toLocaleString('en-US')} Employees ({COMPANY_OVERVIEW.employeesPeriod})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                {COMPANY_OVERVIEW.ceo}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:w-[440px] shrink-0">
            {COMPANY_OVERVIEW.fy26Highlights.map((item) => (
              <div
                key={item.label}
                className="p-3.5 rounded-xl bg-slate-100/80 dark:bg-navy-900/75 border border-slate-200/80 dark:border-slate-800"
              >
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{item.label}</div>
                <div className="flex items-baseline justify-between gap-2 mt-1">
                  <span className="font-display font-bold text-lg text-slate-900 dark:text-white">{item.value}</span>
                  <span className="text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                    {item.change}
                  </span>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-snug">{item.note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Segments & Global Business Presence */}
      <section id="segments" aria-labelledby="segments-heading" className="space-y-6 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 id="segments-heading" className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
              Business Segments, Products &amp; Global Presence — <span className="gradient-text">{selectedYear}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Disaggregated Revenue by Service Offering &amp; Contracting Geography (SEC Form 10-K)
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {/* Business Segments Chart */}
          <div className="xl:col-span-3 glass-card rounded-2xl p-5 sm:p-6">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  Revenue by Service Offering ({selectedYear})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Subscription &amp; Support Cloud Pillars + Professional Services ($ Millions)
                </p>
              </div>
              <Package className="w-5 h-5 text-sky-500" />
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  layout="vertical"
                  data={segments}
                  margin={{ top: 5, right: 24, left: 10, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                  <XAxis
                    type="number"
                    stroke={axisColor}
                    fontSize={11}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(1)}B`}
                  />
                  <YAxis
                    type="category"
                    dataKey="shortName"
                    width={135}
                    stroke={axisColor}
                    fontSize={11}
                    tickLine={false}
                  />
                  <Tooltip
                    content={
                      <GlassTooltip formatter={(val) => formatMillions(val)} />
                    }
                  />
                  <Bar dataKey="revenueM" name="Segment Revenue" radius={[0, 6, 6, 0]}>
                    {segments.map((entry) => (
                      <Cell key={entry.shortName} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Global Presence */}
          <div className="xl:col-span-2 glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  Global Business Presence ({selectedYear})
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Revenue by Geographic Region
                </p>
              </div>
              <Globe2 className="w-5 h-5 text-purple-500" />
            </div>

            <div className="h-52 my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={regions}
                    dataKey="revenueM"
                    nameKey="region"
                    cx="50%"
                    cy="50%"
                    innerRadius={48}
                    outerRadius={76}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {regions.map((r) => (
                      <Cell key={r.region} fill={r.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={
                      <GlassTooltip formatter={(val) => formatBillionsFromMillions(val)} />
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
              {regions.map((r) => (
                <div key={r.region} className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: r.color }} />
                    <span>{r.region}</span>
                  </span>
                  <div className="text-right">
                    <span className="font-mono font-semibold text-slate-900 dark:text-white">
                      {formatBillionsFromMillions(r.revenueM)} ({r.sharePct}%)
                    </span>
                    {r.q3Fy27YoY && (
                      <span className="ml-2 text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
                        {r.q3Fy27YoY}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Products & Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {PRODUCTS_AND_SERVICES.map((prod) => (
            <div key={prod.name} className="glass-card-hover rounded-2xl p-4">
              <div className="text-xs font-semibold text-sky-600 dark:text-sky-400 font-mono">
                {prod.revenueFY26}
              </div>
              <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-1">
                {prod.name}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                {prod.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Competitor Comparison & Future Growth Opportunities */}
      <section id="competitors" aria-labelledby="competitors-heading" className="space-y-6 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="competitors-heading" className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
              Competitor Benchmarking &amp; Growth Catalysts
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Enterprise Cloud &amp; CRM Peers (Approximate TTM / Latest Reported 2026 Public Figures)
            </p>
          </div>

          <div className="inline-flex rounded-xl p-1 bg-slate-200/70 dark:bg-navy-900/80 border border-slate-300/60 dark:border-slate-700/70">
            {[
              { key: 'gaapOpMarginPct', label: 'GAAP Op Margin %' },
              { key: 'annualRevenueB', label: 'Annual Revenue ($B)' },
              { key: 'marketCapB', label: 'Market Cap ($B)' }
            ].map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setCompetitorMetric(m.key)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition ${
                  competitorMetric === m.key
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {/* Competitor Chart */}
          <div className="xl:col-span-2 glass-card rounded-2xl p-5 sm:p-6">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-1">
              Peer Comparison Chart
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              Salesforce highlighted in electric cyan
            </p>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={filteredCompetitors} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                  <XAxis dataKey="ticker" stroke={axisColor} fontSize={11} tickLine={false} />
                  <YAxis
                    stroke={axisColor}
                    fontSize={11}
                    tickLine={false}
                    tickFormatter={(v) => (competitorMetric === 'gaapOpMarginPct' ? `${v}%` : `$${v}B`)}
                  />
                  <Tooltip
                    content={
                      <GlassTooltip
                        formatter={(val) =>
                          competitorMetric === 'gaapOpMarginPct'
                            ? `${Number(val).toFixed(1)}%`
                            : `$${Number(val).toLocaleString('en-US')}B`
                        }
                      />
                    }
                  />
                  <Bar
                    dataKey={competitorMetric}
                    name={
                      competitorMetric === 'gaapOpMarginPct'
                        ? 'GAAP Operating Margin'
                        : competitorMetric === 'annualRevenueB'
                          ? 'Approx. Annual Revenue'
                          : 'Approx. Market Cap'
                    }
                    radius={[6, 6, 0, 0]}
                  >
                    {filteredCompetitors.map((comp) => (
                      <Cell key={comp.ticker} fill={comp.isTarget ? '#00A1E0' : '#6366F1'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Competitor Matrix Table */}
          <div className="xl:col-span-3 glass-card rounded-2xl p-5 sm:p-6 overflow-hidden">
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white mb-4">
              Enterprise Software Peer Matrix
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="py-2.5 pr-3">Company</th>
                    <th className="py-2.5 pr-3">Approx. Revenue</th>
                    <th className="py-2.5 pr-3">Market Cap</th>
                    <th className="py-2.5 pr-3">GAAP Op. Margin</th>
                    <th className="py-2.5 pr-3">Non-GAAP Margin</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
                  {filteredCompetitors.map((c) => (
                    <tr
                      key={c.ticker}
                      className={
                        c.isTarget
                          ? 'bg-sky-500/10 font-medium'
                          : 'hover:bg-blue-500/5 transition'
                      }
                    >
                      <td className="py-2.5 pr-3">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-slate-900 dark:text-white">{c.company}</span>
                          <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {c.ticker}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">{c.focus}</div>
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {c.revenueLabel}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-slate-800 dark:text-slate-200 whitespace-nowrap">
                        {c.marketCapLabel}
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-sky-600 dark:text-sky-400">
                        {c.gaapOpMarginPct.toFixed(1)}%
                      </td>
                      <td className="py-2.5 pr-3 font-mono text-purple-600 dark:text-purple-400">
                        {c.nonGaapOpMarginPct !== null ? `${c.nonGaapOpMarginPct.toFixed(1)}%` : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Future Growth Opportunities */}
        <div className="glass-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-4">
            <Rocket className="w-5 h-5 text-purple-500" />
            <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
              Strategic Growth Opportunities (FY2026–FY2027 Filings)
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
            {GROWTH_OPPORTUNITIES.map((opp) => (
              <div
                key={opp.title}
                className="p-4 rounded-xl bg-gradient-to-br from-blue-600/10 via-indigo-600/5 to-purple-600/10 border border-blue-500/20"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-extrabold text-lg text-sky-600 dark:text-sky-400">
                    {opp.metric}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-600 dark:text-purple-300">
                    {opp.badge}
                  </span>
                </div>
                <h4 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-2">
                  {opp.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                  {opp.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
