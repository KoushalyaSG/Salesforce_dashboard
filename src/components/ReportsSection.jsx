import React from 'react';
import { FileSpreadsheet, FileJson, Printer, ShieldCheck, Download } from 'lucide-react';
import { DATA_PROVENANCE } from '../data/salesforceData';

export function ReportsSection({
  onExportAnnualCsv,
  onExportQuarterlyCsv,
  onExportJson,
  onOpenProvenance
}) {
  const reports = [
    {
      title: '5-Year Annual Consolidated Statements',
      format: 'CSV',
      period: 'FY2022 – FY2026 (SEC Form 10-K)',
      desc: 'Income statement, operating expenses, balance sheet totals, margins, and YoY growth.',
      icon: FileSpreadsheet,
      accent: 'text-sky-500',
      action: onExportAnnualCsv
    },
    {
      title: 'Quarterly Financial Performance Pack',
      format: 'CSV',
      period: 'Q1 FY2024 – Q3 FY2027 (SEC Form 10-Q)',
      desc: 'Quarterly revenue, net income, operating income, GAAP/Non-GAAP EPS, and Free Cash Flow.',
      icon: FileSpreadsheet,
      accent: 'text-purple-500',
      action: onExportQuarterlyCsv
    },
    {
      title: 'Full Executive Intelligence Dataset',
      format: 'JSON',
      period: 'FY2022–FY2027 + 2026 Market & 13F Data',
      desc: 'Complete structured dataset including segments, regions, institutional holders, and peer benchmarks.',
      icon: FileJson,
      accent: 'text-emerald-500',
      action: onExportJson
    }
  ];

  return (
    <section aria-labelledby="reports-heading" className="glass-card rounded-2xl p-5 sm:p-6 animate-slide-up">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h2 id="reports-heading" className="font-display font-bold text-lg text-slate-900 dark:text-white">
            Financial Reports &amp; Data Exports
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Download presentation-ready CSV / JSON financial packs or inspect SEC filing provenance
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 no-print">
          <button
            type="button"
            onClick={onOpenProvenance}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-navy-900/80 border border-slate-300/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition"
          >
            <ShieldCheck className="w-4 h-4 text-sky-500" />
            Data Sources
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-200/80 dark:bg-navy-900/80 border border-slate-300/70 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500/40 transition"
          >
            <Printer className="w-4 h-4 text-purple-500" />
            Print / PDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reports.map((rep) => {
          const Icon = rep.icon;
          return (
            <div
              key={rep.title}
              className="p-4 rounded-xl bg-slate-100/80 dark:bg-navy-900/75 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Icon className={`w-5 h-5 ${rep.accent}`} />
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-blue-500/15 text-sky-600 dark:text-sky-400">
                    {rep.format}
                  </span>
                </div>
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white mt-3">
                  {rep.title}
                </h3>
                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                  {rep.period}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {rep.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={rep.action}
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white transition no-print"
              >
                <Download className="w-3.5 h-3.5" />
                Download {rep.format}
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <span>
          Primary Filings: {DATA_PROVENANCE.latestAnnualPeriod} · {DATA_PROVENANCE.latestQuarterlyPeriod}
        </span>
        <span>
          All figures verified from public SEC 10-K/10-Q/13F filings and market disclosures.
        </span>
      </div>
    </section>
  );
}
