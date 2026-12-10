import React from 'react';
import { X, ShieldCheck, FileText, Calendar } from 'lucide-react';
import { DATA_PROVENANCE } from '../data/salesforceData';

export function ProvenanceModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="provenance-title"
    >
      <div className="glass-card rounded-2xl max-w-xl w-full p-6 border border-blue-500/30 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 flex items-center justify-center text-sky-500">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 id="provenance-title" className="font-display font-bold text-lg text-slate-900 dark:text-white">
                Verified Data & Reporting Periods
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {DATA_PROVENANCE.companyName} ({DATA_PROVENANCE.ticker})
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm text-slate-700 dark:text-slate-300">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-navy-900/70 border border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 mb-1">
                <Calendar className="w-3.5 h-3.5" />
                Latest Annual Period
              </div>
              <p className="font-medium text-slate-900 dark:text-white">{DATA_PROVENANCE.latestAnnualPeriod}</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-100/80 dark:bg-navy-900/70 border border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">
                <Calendar className="w-3.5 h-3.5" />
                Latest Quarterly Period
              </div>
              <p className="font-medium text-slate-900 dark:text-white">{DATA_PROVENANCE.latestQuarterlyPeriod}</p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" />
              Public Disclosure Sources
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-5">
              {DATA_PROVENANCE.sources.map((src) => (
                <li key={src}>{src}</li>
              ))}
            </ul>
          </div>

          <div className="p-3.5 rounded-xl bg-blue-500/10 border border-blue-500/25 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="text-slate-900 dark:text-white">Reporting Notes:</strong> Salesforce&apos;s fiscal year
            runs February 1 through January 31. Margins and YoY growth rates are derived directly from reported SEC
            10-K/10-Q figures. Institutional ownership ranges and peer comparison metrics reflect latest publicly
            disclosed 2026 filings and mid-December 2026 market snapshots without fabricated estimates.
          </div>
        </div>
      </div>
    </div>
  );
}
