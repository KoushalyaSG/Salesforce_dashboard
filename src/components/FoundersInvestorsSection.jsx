import React, { useState, useMemo } from 'react';
import { Linkedin, ExternalLink, Search, Users, ShieldAlert, X } from 'lucide-react';
import { FOUNDERS_AND_INVESTORS } from '../data/salesforceData';

const INVESTOR_CATEGORIES = [
  'All',
  'Company Founder',
  'Company Co-founder',
  'Promoter',
  'Angel Investor',
  'Venture Capital Investor',
  'Institutional Investor',
  'Board Member'
];

export function FoundersInvestorsSection({ globalSearchQuery = '' }) {
  const [localSearch, setLocalSearch] = useState('');
  const [companyFilter, setCompanyFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [designationFilter, setDesignationFilter] = useState('');

  const companies = useMemo(
    () => ['All', ...Array.from(new Set(FOUNDERS_AND_INVESTORS.map((p) => p.company)))],
    []
  );

  const filteredPeople = useMemo(() => {
    const q = (localSearch || globalSearchQuery).trim().toLowerCase();
    const desQ = designationFilter.trim().toLowerCase();

    return FOUNDERS_AND_INVESTORS.filter((person) => {
      if (companyFilter !== 'All' && person.company !== companyFilter) return false;
      if (categoryFilter !== 'All' && person.category !== categoryFilter) return false;
      if (desQ && !person.designation.toLowerCase().includes(desQ)) return false;
      if (!q) return true;
      return (
        person.name.toLowerCase().includes(q) ||
        person.designation.toLowerCase().includes(q) ||
        person.company.toLowerCase().includes(q) ||
        person.category.toLowerCase().includes(q)
      );
    });
  }, [localSearch, globalSearchQuery, companyFilter, categoryFilter, designationFilter]);

  const verifiedCount = useMemo(
    () => filteredPeople.filter((p) => Boolean(p.linkedinUrl)).length,
    [filteredPeople]
  );

  return (
    <section
      id="founders-investors"
      aria-labelledby="founders-investors-heading"
      className="glass-card rounded-2xl p-5 sm:p-6 scroll-mt-24 animate-slide-up"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0A66C2] to-purple-600 flex items-center justify-center text-white shadow-glowBlue">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h2
              id="founders-investors-heading"
              className="font-display font-bold text-lg text-slate-900 dark:text-white"
            >
              Founders, Co-founders &amp; Investors
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Verified executive &amp; investor LinkedIn directory for companies tracked in this dashboard
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="px-2.5 py-1 rounded-full font-mono bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-500/25">
            {verifiedCount} / {filteredPeople.length} Verified LinkedIn
          </span>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search name, company, role..."
            className="w-full pl-9 pr-8 py-2 rounded-xl text-xs bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          {localSearch && (
            <button
              type="button"
              onClick={() => setLocalSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <select
          value={companyFilter}
          onChange={(e) => setCompanyFilter(e.target.value)}
          className="px-3 py-2 rounded-xl text-xs bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          aria-label="Filter by Company"
        >
          {companies.map((c) => (
            <option key={c} value={c} className="bg-white dark:bg-navy-900">
              {c === 'All' ? 'All Companies' : c}
            </option>
          ))}
        </select>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 rounded-xl text-xs bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          aria-label="Filter by Investor Category"
        >
          {INVESTOR_CATEGORIES.map((cat) => (
            <option key={cat} value={cat} className="bg-white dark:bg-navy-900">
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </select>

        <input
          type="text"
          value={designationFilter}
          onChange={(e) => setDesignationFilter(e.target.value)}
          placeholder="Filter by designation (e.g. CEO, CTO)..."
          className="px-3 py-2 rounded-xl text-xs bg-white/80 dark:bg-navy-900/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          aria-label="Filter by Designation"
        />
      </div>

      {/* Directory Table */}
      <div className="mt-4 overflow-x-auto">
        {filteredPeople.length === 0 ? (
          <div className="py-10 text-center rounded-xl border border-dashed border-slate-300 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
            No matching founders or investors found for the selected filters.
          </div>
        ) : (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="py-2.5 pr-3">Name</th>
                <th className="py-2.5 pr-3">Designation</th>
                <th className="py-2.5 pr-3">Company</th>
                <th className="py-2.5 pr-3">Investor / Funder Category</th>
                <th className="py-2.5 pr-3">LinkedIn Profile URL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/70">
              {filteredPeople.map((person) => (
                <tr key={person.id} className="hover:bg-blue-500/5 transition">
                  <td className="py-3 pr-3 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                    {person.name}
                  </td>
                  <td className="py-3 pr-3 text-slate-700 dark:text-slate-300">
                    {person.designation}
                  </td>
                  <td className="py-3 pr-3 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                    {person.company}
                  </td>
                  <td className="py-3 pr-3">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/15 text-sky-700 dark:text-sky-300 border border-blue-500/20 whitespace-nowrap">
                      {person.category}
                    </span>
                  </td>
                  <td className="py-3 pr-3">
                    {person.linkedinUrl ? (
                      <a
                        href={person.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#0A66C2] dark:text-sky-400 hover:underline font-mono"
                      >
                        <Linkedin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate max-w-[260px]">{person.linkedinUrl}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                        <ShieldAlert className="w-3 h-3" />
                        Profile not verified
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
