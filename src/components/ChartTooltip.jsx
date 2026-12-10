import React from 'react';

export function GlassTooltip({ active, payload, label, formatter }) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="glass-card rounded-xl px-3.5 py-2.5 border border-blue-500/30 shadow-xl text-xs min-w-[170px] bg-white/95 dark:bg-navy-900/95">
      {label && (
        <div className="font-display font-bold text-slate-900 dark:text-white pb-1.5 mb-1.5 border-b border-slate-200 dark:border-slate-700/70">
          {label}
        </div>
      )}
      <div className="space-y-1">
        {payload.map((entry, idx) => {
          const formattedVal = formatter
            ? formatter(entry.value, entry.name, entry)
            : entry.value;
          return (
            <div key={idx} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: entry.color || entry.fill || '#38BDF8' }}
                />
                <span>{entry.name}</span>
              </span>
              <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                {formattedVal}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
