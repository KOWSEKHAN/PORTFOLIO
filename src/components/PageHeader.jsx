import React from 'react';

export default function PageHeader({ badge, title, description }) {
  return (
    <div className="relative py-12 md:py-16 border-b border-slate-200 dark:border-slate-800/80 mb-12 overflow-hidden">
      {/* Background subtle light blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-brand-500/10 dark:bg-brand-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
        {badge && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60 mb-4 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
            {badge}
          </div>
        )}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}
