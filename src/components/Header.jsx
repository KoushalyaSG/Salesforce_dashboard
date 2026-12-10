import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  Sun,
  Moon,
  Download,
  Menu,
  Calendar,
  RefreshCw,
  FileSpreadsheet,
  FileJson,
  Printer,
  ChevronDown,
  X
} from 'lucide-react';

export function Header({
  selectedYear,
  onChangeYear,
  selectedQuarter,
  onChangeQuarter,
  searchQuery,
  onChangeSearch,
  theme,
  onToggleTheme,
  onOpenMobileNav,
  onRefresh,
  isRefreshing,
  onExportAnnualCsv,
  onExportQuarterlyCsv,
  onExportJson
}) {
  const [exportOpen, setExportOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setExportOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const years = ['FY2026', 'FY2025', 'FY2024', 'FY2023', 'FY2022'];
  const quarters = ['All', 'Q1', 'Q2', 'Q3', 'Q4'];

  return (
    <header className="sticky top-0 z-30 glass-card border-b border-slate-200/80 dark:border-blue-500/20 px-4 sm:px-6 py-3.5 no-print">
      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-3">
        {/* Left: Mobile Menu + Title + Search */}
        <div className="flex items-center gap-3 flex-1">
          <button
            type="button"
            onClick={onOpenMobileNav}
            className="lg:hidden p-2 rounded-xl bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-blue-500/20 transition"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="Search KPIs, investors, clouds, competitors..."
              className="w-full pl-10 pr-9 py-2 rounded-xl text-sm bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition"
              aria-label="Search dashboard metrics"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onChangeSearch('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Right: Filters + Actions */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Fiscal Year Filter */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700/80">
            <Calendar className="w-3.5 h-3.5 text-sky-500" />
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:inline">Fiscal Year:</span>
            <select
              value={selectedYear}
              onChange={(e) => onChangeYear(e.target.value)}
              className="text-xs font-semibold bg-transparent text-slate-900 dark:text-white focus:outline-none cursor-pointer"
              aria-label="Select Fiscal Year"
            >
              {years.map((fy) => (
                <option key={fy} value={fy} className="bg-white dark:bg-navy-900 text-slate-900 dark:text-white">
                  {fy}
                </option>
              ))}
            </select>
          </div>

          {/* Quarter Filter */}
          <div className="inline-flex items-center rounded-xl p-1 bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700/80">
            {quarters.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => onChangeQuarter(q)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                  selectedQuarter === q
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {q}
              </button>
            ))}
          </div>

          {/* Refresh Data State */}
          <button
            type="button"
            onClick={onRefresh}
            className="p-2 rounded-xl bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-sky-500 hover:border-blue-500/40 transition"
            title="Refresh Dashboard Metrics"
            aria-label="Refresh Dashboard Metrics"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-sky-400' : ''}`} />
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700/80 text-slate-600 dark:text-slate-300 hover:text-amber-400 hover:border-blue-500/40 transition"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Light/Dark Mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* Export Financial Reports Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setExportOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white shadow-glowBlue transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download Report</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </button>

            {exportOpen && (
              <div className="absolute right-0 mt-2 w-60 glass-card rounded-2xl p-2 border border-blue-500/25 shadow-2xl z-50 animate-fade-in">
                <button
                  type="button"
                  onClick={() => {
                    onExportAnnualCsv();
                    setExportOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-500/15 transition text-left"
                >
                  <FileSpreadsheet className="w-4 h-4 text-sky-500" />
                  5-Year Annual Financials (.CSV)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onExportQuarterlyCsv();
                    setExportOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-500/15 transition text-left"
                >
                  <FileSpreadsheet className="w-4 h-4 text-purple-500" />
                  Quarterly Results FY24–FY27 (.CSV)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onExportJson();
                    setExportOpen(false);
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-500/15 transition text-left"
                >
                  <FileJson className="w-4 h-4 text-emerald-500" />
                  Complete Intelligence Pack (.JSON)
                </button>
                <div className="my-1 border-t border-slate-200 dark:border-slate-800" />
                <button
                  type="button"
                  onClick={() => {
                    setExportOpen(false);
                    window.print();
                  }}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-blue-500/15 transition text-left"
                >
                  <Printer className="w-4 h-4 text-slate-400" />
                  Print / Save as PDF
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
