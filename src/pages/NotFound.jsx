import React from 'react';
import { Link } from 'react-router-dom';
import { Database, Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-brand-500/10 text-brand-500 flex items-center justify-center mx-auto shadow-inner">
          <Database className="w-10 h-10 animate-bounce" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-brand-600 dark:text-brand-400">
            Error 404 • NULL Record
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Query Returned 0 Records
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            The path you navigated to does not exist in this portfolio index or has been migrated.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500 transition-colors shadow-sm"
          >
            <Home className="w-4 h-4 mr-2" />
            <span>Return Home</span>
          </Link>
          <Link
            to="/projects"
            className="inline-flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span>Explore Projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
