import React from 'react';
import {
  LayoutDashboard,
  TrendingUp,
  Landmark,
  Globe2,
  Swords,
  FileSpreadsheet,
  X,
  ChevronRight,
  ShieldCheck,
  Users
} from 'lucide-react';
import { SalesforceLogo } from './SalesforceLogo';
import { STOCK_OVERVIEW } from '../data/salesforceData';

const NAV_ITEMS = [
  { id: 'overview', label: 'Executive Overview', icon: LayoutDashboard, badge: '8 KPIs' },
  { id: 'analytics', label: 'Financial Analytics', icon: TrendingUp, badge: '5Y + Qtr' },
  { id: 'investors', label: 'Investors & Stock', icon: Landmark, badge: '13F / CRM' },
  { id: 'founders-investors', label: 'Founders & Investors', icon: Users, badge: 'LinkedIn' },
  { id: 'segments', label: 'Segments & Global', icon: Globe2, badge: 'Clouds' },
  { id: 'competitors', label: 'Competitors & Strategy', icon: Swords, badge: 'Peers' },
  { id: 'reports', label: 'Reports & Filings', icon: FileSpreadsheet, badge: 'Export' }
];

export function Sidebar({ activeSection, onSelectSection, isMobileOpen, onCloseMobile, onOpenProvenance }) {
  const handleSelect = (id) => {
    onSelectSection(id);
    if (isMobileOpen) onCloseMobile();
  };

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/65 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 flex flex-col glass-card border-r border-slate-200/80 dark:border-blue-500/20 transition-transform duration-300 ease-out no-print lg:translate-x-0 ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-slate-200/70 dark:border-slate-800/80">
          <SalesforceLogo className="w-11 h-8" showWordmark />
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800"
            aria-label="Close navigation"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Live Ticker Pill */}
        <div className="px-4 pt-4">
          <div className="rounded-xl p-3.5 bg-gradient-to-br from-blue-600/15 via-indigo-600/10 to-purple-600/15 border border-blue-500/25">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono font-semibold text-sky-600 dark:text-sky-400">NYSE: CRM</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                FY26 10-K + Q3 FY27
              </span>
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="font-display font-bold text-xl tabular-nums text-slate-900 dark:text-white">
                ${STOCK_OVERVIEW.referencePrice.toFixed(2)}
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Mkt Cap ~${STOCK_OVERVIEW.marketCapMidB}B
              </span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1">
              Snapshot: {STOCK_OVERVIEW.asOf} ({STOCK_OVERVIEW.currentPriceRange})
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5" aria-label="Dashboard Sections">
          <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
            Intelligence Modules
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-glowBlue'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-white' : 'text-slate-400 group-hover:text-sky-500 dark:group-hover:text-sky-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>
                <span className="flex items-center gap-1">
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-md font-mono ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-200/80 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                  {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-80" />}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Data Provenance Footer */}
        <div className="p-4 border-t border-slate-200/70 dark:border-slate-800/80">
          <button
            type="button"
            onClick={onOpenProvenance}
            className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium bg-slate-100/80 dark:bg-navy-900/70 hover:bg-blue-500/10 border border-slate-200/80 dark:border-slate-800 hover:border-blue-500/30 text-slate-700 dark:text-slate-300 transition"
          >
            <ShieldCheck className="w-4 h-4 text-sky-500 shrink-0" />
            <div className="text-left">
              <div className="font-semibold text-slate-900 dark:text-white">Verified SEC Filings</div>
              <div className="text-[10px] text-slate-500 dark:text-slate-400">FY22–FY26 10-K &amp; Q3 FY27</div>
            </div>
          </button>
        </div>
      </aside>
    </>
  );
}
