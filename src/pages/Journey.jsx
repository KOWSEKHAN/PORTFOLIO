import React, { useState } from 'react';
import {
  Calendar,
  GraduationCap,
  Briefcase,
  Eye,
  Shield,
  Sparkles,
  Maximize2,
  X,
  CheckCircle2,
  Clock,
  ArrowRight
} from 'lucide-react';
import { timelineClosingStatement, personalInfo } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import PageHeader from '../components/PageHeader';

export default function Journey() {
  const { journey: journeyMilestones } = usePortfolio();
  // Track active reveal for each card
  const [revealedMilestones, setRevealedMilestones] = useState({
    'class-12': false,
    'college': false,
    'internship': false,
  });

  // Track expanded preview modal for high-res document inspection
  const [modalAsset, setModalAsset] = useState(null);

  const toggleReveal = (id) => {
    setRevealedMilestones((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleReveal(id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
      <PageHeader
        badge="Milestones & Trajectory"
        title="Academic & Professional Journey"
        description="A verified chronological timeline tracing educational foundations and career targets. Click, hover, or tap each card to flip and inspect verified credentials and academic records."
      />

      {/* Privacy Notice Banner */}
      <div className="mb-12 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-3">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-brand-500 flex-shrink-0" />
          <span>
            <strong>Privacy Safeguard:</strong> Personal register numbers and date-of-birth identifiers on displayed official certificates are protected for public presentation while preserving academic marks and institutional authenticity.
          </span>
        </div>
      </div>

      {/* TIMELINE CONTAINER */}
      {/* Desktop: Horizontal layout with connecting guide line */}
      {/* Mobile: Compact vertical timeline */}
      <div className="relative">
        
        {/* Horizontal Connector Line for Desktop */}
        <div className="hidden lg:block absolute top-[180px] left-10 right-10 h-0.5 bg-gradient-to-r from-brand-500 via-cyan-400 to-emerald-400 opacity-40 z-0" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
          {journeyMilestones.map((milestone, idx) => {
            const isRevealed = revealedMilestones[milestone.id];
            const isInternship = milestone.id === 'internship';

            return (
              <div
                key={milestone.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
              >
                <div>
                  {/* Card Header & Milestone Badge */}
                  <div className="p-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60">
                        <Calendar className="w-3.5 h-3.5" />
                        {milestone.period}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        Stage 0{idx + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                      {milestone.title}
                    </h3>
                    <p className="text-xs font-medium text-brand-600 dark:text-brand-400 mt-1">
                      {milestone.institution}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {milestone.location}
                    </p>
                  </div>

                  {/* INTERACTIVE ASSET REVEAL CONTAINER */}
                  <div
                    tabIndex={0}
                    role="button"
                    aria-label={`Toggle verified record reveal for ${milestone.title}`}
                    onClick={() => toggleReveal(milestone.id)}
                    onKeyDown={(e) => handleKeyDown(e, milestone.id)}
                    className="relative aspect-[4/3] w-full bg-slate-950 cursor-pointer overflow-hidden group select-none focus:outline-none focus:ring-2 focus:ring-brand-500"
                  >
                    {/* Front Asset (ID / Badge) */}
                    <img
                      src={milestone.frontAsset}
                      alt={`${milestone.title} - Front ID Document`}
                      className={`absolute inset-0 w-full h-full object-contain p-2 bg-slate-900 transition-all duration-500 ease-in-out ${
                        isRevealed ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'
                      }`}
                    />

                    {/* Back / Reveal Asset */}
                    {isInternship ? (
                      /* Special Internship Reveal: Exact Status Phrase + Portrait */
                      <div
                        className={`absolute inset-0 w-full h-full bg-gradient-to-br from-slate-900 via-slate-850 to-brand-950 p-6 flex flex-col items-center justify-center text-center transition-all duration-500 ease-in-out ${
                          isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                        }`}
                      >
                        <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-brand-400 mb-3 shadow-lg">
                          <img
                            src={milestone.revealAsset}
                            alt="Kowsekhan K R - Portrait"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                        <span className="text-xs uppercase font-mono tracking-wider text-brand-400">
                          Professional Status
                        </span>
                        <div className="text-2xl font-black text-white mt-1 tracking-tight">
                          "{milestone.statusPhrase}"
                        </div>
                        <p className="text-xs text-slate-300 mt-2 max-w-xs leading-relaxed">
                          Actively seeking Data Analyst and Data Science opportunities to contribute real value.
                        </p>
                      </div>
                    ) : (
                      /* Academic Result Reveal */
                      <img
                        src={milestone.revealAsset}
                        alt={`${milestone.title} - Official Academic Result`}
                        className={`absolute inset-0 w-full h-full object-contain p-2 bg-slate-900 transition-all duration-500 ease-in-out ${
                          isRevealed ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                        }`}
                      />
                    )}

                    {/* Hover / Tap Hint Overlay */}
                    <div className="absolute bottom-3 right-3 z-20">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-black/75 text-white backdrop-blur-md border border-white/20 shadow-md">
                        <Eye className="w-3.5 h-3.5 text-brand-400" />
                        <span>{isRevealed ? 'Show ID Card' : 'Click / Tap to Reveal'}</span>
                      </span>
                    </div>

                    {/* Expand Document Button */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setModalAsset({
                          src: isRevealed ? milestone.revealAsset : milestone.frontAsset,
                          title: isRevealed ? milestone.revealLabel : `${milestone.title} - ID Card`,
                          isSpecial: isInternship && isRevealed
                        });
                      }}
                      className="absolute top-3 right-3 z-20 p-2 rounded-lg bg-black/60 hover:bg-black/80 text-white backdrop-blur-md border border-white/20 transition-colors"
                      title="Expand to Full View"
                      aria-label="Expand document view"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Body & Academic Breakdown */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">Verified Result / Status</span>
                      <span className="text-xs font-mono font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/60 px-2 py-0.5 rounded">
                        {milestone.grade}
                      </span>
                    </div>

                    <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                      {milestone.highlights.map((item, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                      {milestone.summary}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => toggleReveal(milestone.id)}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-brand-500 hover:text-white dark:hover:bg-brand-600 transition-colors"
                  >
                    {isRevealed ? 'Flip to Document Front' : `Reveal ${milestone.revealLabel || 'Record'}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* MEMORABLE ORIGINAL TIMELINE CLOSING STATEMENT */}
      <div className="mt-20 pt-12 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            <Sparkles className="w-4 h-4" />
            <span>Core Conviction</span>
          </div>
          <blockquote className="text-xl sm:text-2xl font-semibold text-slate-900 dark:text-slate-100 leading-relaxed italic">
            "{timelineClosingStatement}"
          </blockquote>
          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono pt-1">
            — Kowsekhan K R • B.Tech AI & Data Science
          </div>
        </div>
      </div>

      {/* HIGH-RES DOCUMENT MODAL VIEWER */}
      {modalAsset && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
          onClick={() => setModalAsset(null)}
        >
          <div
            className="relative max-w-4xl w-full max-h-[90vh] bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 p-4 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-800 text-white">
              <span className="text-sm font-semibold truncate font-mono">
                {modalAsset.title}
              </span>
              <button
                type="button"
                onClick={() => setModalAsset(null)}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-auto p-4 flex items-center justify-center bg-slate-950">
              {modalAsset.isSpecial ? (
                <div className="text-center p-8 space-y-4">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-brand-500 mx-auto shadow-2xl">
                    <img
                      src={modalAsset.src}
                      alt="Portrait"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <h3 className="text-3xl font-extrabold text-white">
                    "Yet to accomplish"
                  </h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    A deliberate commitment to genuine achievement and forward momentum in Data Analytics and Data Science.
                  </p>
                </div>
              ) : (
                <img
                  src={modalAsset.src}
                  alt={modalAsset.title}
                  className="max-h-[75vh] w-auto object-contain rounded-lg shadow-lg"
                />
              )}
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Authentic verification record</span>
              <button
                onClick={() => setModalAsset(null)}
                className="px-3 py-1 rounded-lg bg-slate-800 text-white hover:bg-slate-700"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
