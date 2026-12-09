import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Cpu,
  Code2,
  Database,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  Terminal,
  FileCode2,
  Workflow
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import PageHeader from '../components/PageHeader';

export default function Skills() {
  const { skills: skillsData } = usePortfolio();
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Data Analytics':
        return <BarChart3 className="w-6 h-6 text-cyan-500" />;
      case 'Data Science & Machine Learning':
        return <Cpu className="w-6 h-6 text-emerald-500" />;
      case 'Programming & Software Development':
        return <Code2 className="w-6 h-6 text-indigo-500" />;
      default:
        return <Database className="w-6 h-6 text-amber-500" />;
    }
  };

  const getLevelBadgeClass = (level) => {
    switch (level) {
      case 'Core':
        return 'bg-brand-500/10 text-brand-600 dark:text-brand-400 border-brand-500/30 font-semibold';
      case 'Advanced':
        return 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/30 font-semibold';
      case 'Proficient':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      case 'Working Knowledge':
        return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/30';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <PageHeader
        badge="Technical Inventory"
        title="Skills & Toolbox"
        description="A structured, honest overview of technical competencies, prioritized by primary analytical domains, statistical learning workflows, and supporting development tools. Zero arbitrary percentage bars."
      />

      {/* Strategic Hierarchy Notice */}
      <div className="mb-12 p-4 sm:p-5 rounded-2xl bg-brand-50/60 dark:bg-brand-950/20 border border-brand-200/80 dark:border-brand-900/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400 flex-shrink-0">
            <Workflow className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Data Analyst Priority Hierarchy
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Data Analytics and Data Science receive strongest visual emphasis, backed by project evidence from Power BI, SQL, and predictive machine learning implementations.
            </p>
          </div>
        </div>

        <Link
          to="/projects"
          className="inline-flex items-center text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 whitespace-nowrap self-start sm:self-center"
        >
          <span>View Related Projects</span>
          <ArrowRight className="w-3.5 h-3.5 ml-1" />
        </Link>
      </div>

      {/* Grouped Skills Sections */}
      <div className="space-y-12">
        {skillsData.map((cat, idx) => (
          <section
            key={cat.category}
            className={`rounded-2xl border p-6 sm:p-8 transition-all ${
              cat.prominent
                ? 'border-brand-500/30 bg-white dark:bg-slate-900/90 shadow-md shadow-brand-500/5'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50'
            }`}
          >
            {/* Category Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-800 gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shadow-inner">
                  {getCategoryIcon(cat.category)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-semibold uppercase text-brand-600 dark:text-brand-400">
                      {cat.headline}
                    </span>
                    {cat.prominent && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-brand-500 text-white font-mono">
                        Priority
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-0.5">
                    {cat.category}
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md sm:text-right">
                {cat.description}
              </p>
            </div>

            {/* Skills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-6">
              {cat.skills && cat.skills.filter(s => s.visibility !== false).map((skill) => (
                <div
                  key={skill.name}
                  className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-850 hover:bg-slate-100/70 dark:hover:bg-slate-800 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-semibold text-sm text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {skill.name}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] border font-mono ${getLevelBadgeClass(
                        skill.level
                      )}`}
                    >
                      {skill.level}
                    </span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {skill.notes}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Editing Instructions Callout */}
      <div className="mt-16 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 text-center max-w-2xl mx-auto space-y-2">
        <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider">
          Maintainable Architecture
        </span>
        <h4 className="text-sm font-bold text-slate-900 dark:text-white">
          Structured Data Architecture
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
          Skills and categories are loaded from <code className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-brand-600 dark:text-brand-400 font-mono">src/data/portfolioData.js</code>. Add, edit, or adjust items directly in that file without altering UI components.
        </p>
      </div>
    </div>
  );
}
