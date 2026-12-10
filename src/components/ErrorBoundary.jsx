import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.'
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Dashboard component error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="glass-card rounded-2xl p-6 border border-rose-500/30 bg-rose-500/5 text-center my-4">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-rose-500/15 text-rose-400 mb-3">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h3 className="font-display font-semibold text-base text-slate-900 dark:text-white">
            {this.props.fallbackTitle || 'Visualization Unavailable'}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 max-w-md mx-auto">
            {this.state.errorMessage}
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, errorMessage: '' })}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Retry Render
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="glass-card rounded-2xl p-5 h-36">
            <div className="h-3.5 w-28 bg-slate-300/60 dark:bg-slate-700/60 rounded mb-4" />
            <div className="h-8 w-36 bg-slate-300/70 dark:bg-slate-700/70 rounded mb-3" />
            <div className="h-3 w-24 bg-slate-200/60 dark:bg-slate-800/80 rounded" />
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-2xl p-6 h-80" />
        <div className="glass-card rounded-2xl p-6 h-80" />
      </div>
    </div>
  );
}
