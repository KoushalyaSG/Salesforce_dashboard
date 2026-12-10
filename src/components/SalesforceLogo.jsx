import React from 'react';

export function SalesforceLogo({ className = 'w-11 h-8', showWordmark = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        viewBox="0 0 120 84"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-label="Salesforce Cloud Logo"
      >
        <defs>
          <linearGradient id="sfCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#00A1E0" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
        </defs>
        <path
          d="M49.6 15.6C53.9 11.1 59.9 8.3 66.6 8.3C76.7 8.3 85.4 14.8 88.6 23.9C91.7 22.5 95.1 21.8 98.7 21.8C110.5 21.8 120 31.3 120 43.1C120 54.8 110.5 64.4 98.7 64.4C97.1 64.4 95.6 64.2 94.1 63.9C91.4 70.1 85.2 74.4 78.0 74.4C74.9 74.4 72.0 73.6 69.5 72.2C66.1 76.9 60.5 80.0 54.2 80.0C45.9 80.0 38.8 74.6 36.3 67.1C34.9 67.4 33.4 67.6 31.9 67.6C20.9 67.6 12.0 58.7 12.0 47.7C12.0 40.3 16.0 33.8 22.0 30.4C21.3 28.4 20.9 26.2 20.9 24.0C20.9 13.7 29.2 5.4 39.5 5.4C43.4 5.4 47.0 6.6 50.0 8.7L49.6 15.6Z"
          fill="url(#sfCloudGrad)"
        />
        <text
          x="63"
          y="49"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="17"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, Inter, sans-serif"
          letterSpacing="-0.5"
        >
          CRM
        </text>
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-tight">
          <span className="font-display font-bold text-base tracking-tight text-slate-900 dark:text-white">
            salesforce
          </span>
          <span className="text-[11px] font-medium tracking-wider uppercase text-sky-600 dark:text-sky-400">
            Financial Intel
          </span>
        </div>
      )}
    </div>
  );
}
