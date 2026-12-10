import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, Youtube, ArrowRight, BarChart2, Cpu, Code, Layers } from 'lucide-react';

export default function ProjectCard({ project }) {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Data Analytics':
        return <BarChart2 className="w-4 h-4 text-cyan-500" />;
      case 'Data Science & ML':
        return <Cpu className="w-4 h-4 text-emerald-500" />;
      default:
        return <Code className="w-4 h-4 text-indigo-500" />;
    }
  };

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 hover:border-brand-500/50 dark:hover:border-brand-500/50 hover:shadow-xl hover:shadow-brand-500/5 transition-all duration-300 overflow-hidden">
      <div>
        {/* Visual Preview / Media Header */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-950/80 border-b border-slate-100 dark:border-slate-800">
          {project.thumbnail ? (
            <img
              src={project.thumbnail}
              alt={`${project.title} preview`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300 motion-reduce:transform-none"
            />
          ) : (
            <>
              {/* Subtle analytical gradient and grid background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.accentColor} opacity-15 group-hover:opacity-25 transition-opacity`} />
              <div className="absolute inset-0 bg-grid-pattern opacity-30" />

              {/* Center Graphic Badge */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white mb-2 shadow-inner group-hover:scale-110 transition-transform">
                  {getCategoryIcon(project.category)}
                </div>
                <span className="text-xs font-mono font-medium text-slate-200 uppercase tracking-wider">
                  {project.category}
                </span>
                <span className="text-sm font-bold text-white mt-1 max-w-[260px] line-clamp-1">
                  {project.title}
                </span>
              </div>
            </>
          )}

          {/* Category Pill Tag */}
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-900/80 text-white backdrop-blur-sm border border-white/10 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-400"></span>
              {project.category}
            </span>
          </div>

          {/* Demo Status Badge */}
          {project.links.live && (
            <div className="absolute top-3 right-3">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-emerald-950/80 text-emerald-300 backdrop-blur-sm border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Live Demo Active
              </span>
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-6">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
            <Link to={`/projects/${project.slug}`}>
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Metric Highlights if available */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="grid grid-cols-2 gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
              {project.metrics.slice(0, 2).map((m, idx) => (
                <div key={idx} className="text-xs">
                  <span className="text-slate-400 block truncate">{m.label}</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200 truncate block font-mono">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Technology Badges */}
          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.tags.slice(0, 5).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60 font-mono"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 5 && (
              <span className="px-2 py-0.5 text-[11px] text-slate-400 font-mono">
                +{project.tags.length - 5}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer: Independent Action Links & Detail View */}
      <div className="p-6 pt-0 mt-2">
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center space-x-2">
            {/* GitHub Link */}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="View GitHub Repository"
                aria-label={`View GitHub repository for ${project.title}`}
              >
                <Github className="w-4 h-4" />
              </a>
            )}

            {/* Live Demo Link */}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Open Live Deployment"
                aria-label={`Open live deployment for ${project.title}`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}

            {/* Video Walkthrough Status */}
            {project.links.youtube ? (
              <a
                href={project.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                title="Watch Video Demonstration"
                aria-label={`Watch video demonstration for ${project.title}`}
              >
                <Youtube className="w-4 h-4" />
              </a>
            ) : (
              <span
                className="p-2 text-slate-300 dark:text-slate-600 cursor-not-allowed"
                title="Video walkthrough currently in production"
                aria-label="Video walkthrough pending"
              >
                <Youtube className="w-4 h-4 opacity-50" />
              </span>
            )}
          </div>

          {/* Direct Link to Project Detail Page */}
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300 group/link"
          >
            <span>Project Details</span>
            <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
