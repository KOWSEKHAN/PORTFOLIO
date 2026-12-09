import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Youtube,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Cpu,
  BarChart3,
  Layers,
  Code2,
  ShieldAlert,
  Share2
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function ProjectDetail() {
  const { projects: projectsData } = usePortfolio();
  const { slug } = useParams();
  const navigate = useNavigate();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const project = projectsData.find((p) => p.slug === slug || p.id === slug);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto mb-4">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Project Not Found
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          The requested project record could not be found in the portfolio catalogue.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center px-4 py-2 rounded-xl text-sm font-semibold bg-brand-600 text-white hover:bg-brand-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          <span>Back to Projects Catalogue</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-6">
      
      {/* Back button */}
      <div className="mb-8">
        <Link
          to="/projects"
          className="inline-flex items-center text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          <span>Back to All Projects</span>
        </Link>
      </div>

      {/* Project Header Banner */}
      <header className="space-y-6 pb-8 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 font-mono">
            {project.category}
          </span>
          {project.links.live && (
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              Live Deployment Active
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight">
          {project.title}
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
          {project.shortDescription}
        </p>

        {/* Action Button Row */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-800 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors border border-slate-200 dark:border-slate-700 shadow-sm"
            >
              <Github className="w-4 h-4 mr-2" />
              <span>Source Repository</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1.5 opacity-60" />
            </a>
          )}

          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-colors shadow-sm"
            >
              <span>Launch Live System</span>
              <ExternalLink className="w-4 h-4 ml-2" />
            </a>
          )}

          {project.links.youtube ? (
            <a
              href={project.links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 hover:bg-red-100 transition-colors border border-red-200 dark:border-red-900/40"
            >
              <Youtube className="w-4 h-4 mr-2" />
              <span>Watch Video Walkthrough</span>
            </a>
          ) : (
            <span className="inline-flex items-center px-4 py-2.5 rounded-xl text-xs font-mono text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
              <Youtube className="w-4 h-4 mr-2 opacity-50" />
              <span>Video Demonstration Pending</span>
            </span>
          )}
        </div>
      </header>

      {/* Metric High-Level Overview Grid */}
      {project.metrics && (
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-10">
          {project.metrics.map((m, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm"
            >
              <span className="text-xs font-medium text-slate-400 block truncate">
                {m.label}
              </span>
              <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-1 font-mono">
                {m.value}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Main Content Sections */}
      <div className="space-y-12 text-slate-700 dark:text-slate-300 leading-relaxed">
        
        {/* Overview */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Overview & Motivation
          </h2>
          <p>{project.overview}</p>
        </section>

        {/* Problem Statement */}
        <section className="space-y-3 p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>Problem Statement</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {project.problemStatement}
          </p>
        </section>

        {/* Solution Architecture */}
        <section className="space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-brand-500" />
            <span>Analytical & Technical Solution</span>
          </h2>
          <p>{project.solution}</p>

          {/* System Architecture List if provided */}
          {project.systemArchitecture && (
            <div className="mt-4 space-y-2.5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
                System Workflow Components:
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.systemArchitecture.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Key Visuals List if provided */}
          {project.keyVisuals && (
            <div className="mt-4 space-y-2.5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
                Dashboard Visualizations & Drill-Down Views:
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.keyVisuals.map((visual, idx) => (
                  <li
                    key={idx}
                    className="flex items-center gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-500 flex-shrink-0" />
                    <span>{visual}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Implemented Features List if provided */}
          {project.implementedFeatures && (
            <div className="mt-4 space-y-2.5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
                Verified Implemented Features:
              </h3>
              <ul className="space-y-2">
                {project.implementedFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Supported Features List for tools */}
          {project.supportedFeatures && (
            <div className="mt-4 space-y-2.5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white font-mono">
                Execution Visualizer Features:
              </h3>
              <ul className="space-y-2">
                {project.supportedFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Technical Details Breakdown */}
        {project.techDetails && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Data Modeling & Calculation Specifications
            </h2>
            <div className="space-y-3">
              {project.techDetails.map((td, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                >
                  <span className="font-semibold text-slate-900 dark:text-white text-sm block mb-1">
                    {td.name}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                    {td.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Technical Qualification Note */}
        {project.technicalQualification && (
          <section className="p-5 rounded-2xl bg-cyan-50/70 dark:bg-cyan-950/20 border border-cyan-200 dark:border-cyan-900/40 space-y-2 text-xs sm:text-sm text-cyan-900 dark:text-cyan-200">
            <div className="flex items-center gap-2 font-bold font-mono">
              <ShieldAlert className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Model Evaluation Provenance Note</span>
            </div>
            <p>{project.technicalQualification}</p>
          </section>
        )}

        {/* Current Status Note */}
        {project.currentStatusNote && (
          <section className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/20 border border-indigo-200 dark:border-indigo-900/40 space-y-2 text-xs sm:text-sm text-indigo-900 dark:text-indigo-200">
            <div className="flex items-center gap-2 font-bold font-mono">
              <Cpu className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Current Implementation Status</span>
            </div>
            <p>{project.currentStatusNote}</p>
          </section>
        )}

        {/* Technologies Used */}
        <section className="space-y-3">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            Technology Stack & Tools
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* Limitations & Real-World Constraints */}
        {project.limitations && (
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Limitations & Boundary Constraints
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/40 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
              {project.limitations}
            </p>
          </section>
        )}

        {/* What I Learned */}
        {project.learnings && (
          <section className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Key Engineering & Analytical Learnings
            </h2>
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300">
              {project.learnings}
            </p>
          </section>
        )}

      </div>

      {/* Bottom Navigation */}
      <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        <Link
          to="/projects"
          className="inline-flex items-center text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-500"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          <span>Back to All Projects</span>
        </Link>

        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-brand-600 dark:hover:text-brand-400"
          >
            <span>Open Live App</span>
            <ExternalLink className="w-4 h-4 ml-1.5" />
          </a>
        )}
      </div>

    </div>
  );
}
