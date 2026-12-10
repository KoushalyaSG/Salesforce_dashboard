import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { KpiSection } from './components/KpiSection';
import { FinancialAnalyticsSection } from './components/FinancialAnalyticsSection';
import { InvestorSection } from './components/InvestorSection';
import { BusinessIntelSection } from './components/BusinessIntelSection';
import { ReportsSection } from './components/ReportsSection';
import { ProvenanceModal } from './components/ProvenanceModal';
import { FoundersInvestorsSection } from './components/FoundersInvestorsSection';
import { ErrorBoundary, DashboardSkeleton } from './components/ErrorBoundary';
import {
  DATA_PROVENANCE,
  COMPANY_OVERVIEW,
  ANNUAL_FINANCIALS,
  QUARTERLY_FINANCIALS,
  SEGMENT_REVENUE_BY_YEAR,
  GEOGRAPHIC_REVENUE_BY_YEAR,
  STOCK_OVERVIEW,
  STOCK_PRICE_2026,
  INSTITUTIONAL_INVESTORS,
  COMPETITORS
} from './data/salesforceData';
import {
  exportAnnualCsv,
  exportQuarterlyCsv,
  exportFullReportJson
} from './utils/formatters';

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('sf-intel-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [selectedYear, setSelectedYear] = useState('FY2026');
  const [selectedQuarter, setSelectedQuarter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('overview');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isProvenanceOpen, setIsProvenanceOpen] = useState(false);

  const sectionRefs = {
    overview: useRef(null),
    analytics: useRef(null),
    investors: useRef(null),
    segments: useRef(null),
    competitors: useRef(null),
    reports: useRef(null)
  };

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('sf-intel-theme', theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 380);
    return () => clearTimeout(timer);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setIsLoading(true);
    setTimeout(() => {
      setIsRefreshing(false);
      setIsLoading(false);
    }, 450);
  };

  const handleSelectSection = (id) => {
    setActiveSection(id);
    const byId = document.getElementById(id);
    if (byId) {
      byId.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const target = sectionRefs[id]?.current;
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const searchSummary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    const matches = [];
    if ('total revenue net profit operating income eps assets liabilities margin growth'.includes(q)) {
      matches.push({ label: 'KPIs', section: 'overview' });
    }
    SEGMENT_REVENUE_BY_YEAR.FY2026.forEach((s) => {
      if (s.name.toLowerCase().includes(q) || s.shortName.toLowerCase().includes(q)) {
        matches.push({ label: s.shortName, section: 'segments' });
      }
    });
    INSTITUTIONAL_INVESTORS.forEach((inv) => {
      if (inv.name.toLowerCase().includes(q) || inv.vehicle.toLowerCase().includes(q)) {
        matches.push({ label: inv.name, section: 'investors' });
      }
    });
    COMPETITORS.forEach((c) => {
      if (c.company.toLowerCase().includes(q) || c.ticker.toLowerCase().includes(q) || c.focus.toLowerCase().includes(q)) {
        matches.push({ label: `${c.company} (${c.ticker})`, section: 'competitors' });
      }
    });
    return matches;
  }, [searchQuery]);

  const selectedYearIndex = useMemo(
    () => ANNUAL_FINANCIALS.findIndex((item) => item.fiscalYear === selectedYear),
    [selectedYear]
  );

  const selectedYearData = ANNUAL_FINANCIALS[selectedYearIndex] || ANNUAL_FINANCIALS[ANNUAL_FINANCIALS.length - 1];
  const previousYearData = selectedYearIndex > 0 ? ANNUAL_FINANCIALS[selectedYearIndex - 1] : null;

  const handleExportJson = () => {
    exportFullReportJson({
      provenance: DATA_PROVENANCE,
      companyOverview: COMPANY_OVERVIEW,
      annualFinancials: ANNUAL_FINANCIALS,
      quarterlyFinancials: QUARTERLY_FINANCIALS,
      segmentsByYear: SEGMENT_REVENUE_BY_YEAR,
      geographicRevenueByYear: GEOGRAPHIC_REVENUE_BY_YEAR,
      stockOverview: STOCK_OVERVIEW,
      stockPrice2026: STOCK_PRICE_2026,
      institutionalInvestors: INSTITUTIONAL_INVESTORS,
      competitors: COMPETITORS
    });
  };

  return (
    <div className="min-h-screen relative text-slate-900 dark:text-slate-100">
      {/* Ambient Background Gradients */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-blue-600/15 dark:bg-blue-600/20 blur-[130px]" />
        <div className="absolute top-1/3 -right-40 w-[480px] h-[480px] rounded-full bg-purple-600/15 dark:bg-purple-600/20 blur-[130px]" />
        <div className="absolute -bottom-40 left-1/3 w-[460px] h-[460px] rounded-full bg-sky-500/10 dark:bg-cyan-500/10 blur-[120px]" />
      </div>

      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        isMobileOpen={isMobileNavOpen}
        onCloseMobile={() => setIsMobileNavOpen(false)}
        onOpenProvenance={() => setIsProvenanceOpen(true)}
      />

      <div className="lg:pl-72 flex flex-col min-h-screen">
        <Header
          selectedYear={selectedYear}
          onChangeYear={setSelectedYear}
          selectedQuarter={selectedQuarter}
          onChangeQuarter={setSelectedQuarter}
          searchQuery={searchQuery}
          onChangeSearch={setSearchQuery}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
          onOpenMobileNav={() => setIsMobileNavOpen(true)}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
          onExportAnnualCsv={() => exportAnnualCsv(ANNUAL_FINANCIALS)}
          onExportQuarterlyCsv={() => exportQuarterlyCsv(QUARTERLY_FINANCIALS)}
          onExportJson={handleExportJson}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 space-y-10 max-w-[1600px] w-full mx-auto">
          {/* Executive Hero Banner */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 border border-blue-500/25 bg-gradient-to-r from-blue-600/10 via-indigo-600/5 to-purple-600/10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/25">
                    NYSE: CRM
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-purple-500/15 text-purple-600 dark:text-purple-300 border border-purple-500/25">
                    FY Ends Jan 31 · Verified SEC 10-K / 10-Q / 13F
                  </span>
                </div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-slate-900 dark:text-white">
                  Salesforce Financial Intelligence Dashboard
                </h1>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
                  Executive analytics covering FY2022–FY2026 annual filings, Q1–Q3 FY2027 momentum, institutional ownership, and peer benchmarks.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0 no-print">
                <button
                  type="button"
                  onClick={() => setIsProvenanceOpen(true)}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-sky-500/40 transition"
                >
                  Reporting Periods &amp; Sources
                </button>
              </div>
            </div>
          </div>

          {searchSummary && (
            <div className="glass-card rounded-2xl p-4 border border-sky-500/30 flex flex-wrap items-center justify-between gap-3 animate-fade-in">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-200">
                  Search matches for &ldquo;{searchQuery}&rdquo;:
                </span>
                {searchSummary.length > 0 ? (
                  searchSummary.slice(0, 6).map((m, idx) => (
                    <button
                      key={`${m.label}-${idx}`}
                      type="button"
                      onClick={() => handleSelectSection(m.section)}
                      className="px-2.5 py-1 rounded-full bg-blue-500/15 text-sky-600 dark:text-sky-300 border border-blue-500/25 hover:bg-blue-500/25 transition font-medium"
                    >
                      {m.label}
                    </button>
                  ))
                ) : (
                  <span className="text-slate-500 dark:text-slate-400">
                    No direct matches in KPIs, segments, investors, or peers. Showing full dataset below.
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
              >
                Reset Search
              </button>
            </div>
          )}

          {isLoading ? (
            <DashboardSkeleton />
          ) : (
            <ErrorBoundary fallbackTitle="Dashboard Section Error">
              <div id="overview" ref={sectionRefs.overview} className="scroll-mt-24">
                <KpiSection
                  annualData={ANNUAL_FINANCIALS}
                  selectedYearData={selectedYearData}
                  previousYearData={previousYearData}
                  searchQuery={searchQuery}
                />
              </div>

              <div id="analytics" ref={sectionRefs.analytics} className="scroll-mt-24">
                <FinancialAnalyticsSection
                  annualData={ANNUAL_FINANCIALS}
                  quarterlyData={QUARTERLY_FINANCIALS}
                  selectedYear={selectedYear}
                  selectedQuarter={selectedQuarter}
                  theme={theme}
                />
              </div>

              <div id="investors" ref={sectionRefs.investors} className="scroll-mt-24">
                <InvestorSection searchQuery={searchQuery} theme={theme} />
              </div>

              <FoundersInvestorsSection globalSearchQuery={searchQuery} />

              <div ref={sectionRefs.segments} className="scroll-mt-24">
                <BusinessIntelSection
                  selectedYear={selectedYear}
                  searchQuery={searchQuery}
                  theme={theme}
                />
              </div>

              <div id="reports" ref={sectionRefs.reports} className="scroll-mt-24">
                <ReportsSection
                  onExportAnnualCsv={() => exportAnnualCsv(ANNUAL_FINANCIALS)}
                  onExportQuarterlyCsv={() => exportQuarterlyCsv(QUARTERLY_FINANCIALS)}
                  onExportJson={handleExportJson}
                  onOpenProvenance={() => setIsProvenanceOpen(true)}
                />
              </div>
            </ErrorBoundary>
          )}
        </main>
      </div>

      <ProvenanceModal
        isOpen={isProvenanceOpen}
        onClose={() => setIsProvenanceOpen(false)}
      />
    </div>
  );
}
