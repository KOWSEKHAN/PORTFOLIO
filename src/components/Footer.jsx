import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Youtube, ArrowUpRight, ShieldCheck, MapPin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Footer() {
  const { openAuthModal, personalInfo, siteSettings } = usePortfolio();
  const initials = siteSettings?.brandInitials || 'KR';
  const footerNote = siteSettings?.footerNote || `© ${new Date().getFullYear()} ${personalInfo.name}. All verified projects & academic records authentic.`;
  const footerSubtext = siteSettings?.footerSubtext || 'Data Analyst Portfolio • B.Tech AI & Data Science (KIT)';

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950/60 mt-20 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Col 1: Identity & Positioning */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={openAuthModal}
                className="group flex items-center space-x-3 text-left focus:outline-none cursor-pointer transition-opacity hover:opacity-90"
                title={personalInfo.name}
                aria-label={personalInfo.name}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white font-mono font-bold text-xs transition-transform group-hover:scale-105 shadow-sm">
                  {initials}
                </div>
                <span className="font-bold text-lg text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {personalInfo.name}
                </span>
              </button>
              <span className="text-xs px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 font-medium">
                {personalInfo.role}
              </span>
            </div>
            
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md leading-relaxed">
              {personalInfo.tagline}
            </p>

            <div className="flex items-center text-xs text-slate-500 dark:text-slate-400 gap-1.5 pt-1">
              <MapPin className="w-3.5 h-3.5 text-brand-500" />
              <span>{personalInfo.education.institution}, {personalInfo.education.location}</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
              Portfolio
            </h4>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link to="/about" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  About Background
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Project Catalogue
                </Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Skills & Toolbox
                </Link>
              </li>
              <li>
                <Link to="/journey" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Academic Journey
                </Link>
              </li>
              <li>
                <Link to="/resume" className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                  Resume & Credentials
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Connect */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider font-mono">
              Direct Connect
            </h4>
            <div className="flex flex-col space-y-2.5">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors group"
              >
                <Github className="w-4 h-4 mr-2 text-slate-400 group-hover:text-brand-500 transition-colors" />
                <span>GitHub Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-70 group-hover:opacity-100" />
              </a>

              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors group"
              >
                <Linkedin className="w-4 h-4 mr-2 text-slate-400 group-hover:text-brand-500 transition-colors" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-70 group-hover:opacity-100" />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors group"
              >
                <Mail className="w-4 h-4 mr-2 text-slate-400 group-hover:text-brand-500 transition-colors" />
                <span>{personalInfo.email}</span>
              </a>

              {personalInfo.socials.youtube ? (
                <a
                  href={personalInfo.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm text-slate-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors group"
                >
                  <Youtube className="w-4 h-4 mr-2 text-slate-400 group-hover:text-brand-500 transition-colors" />
                  <span>YouTube Channel</span>
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1 opacity-70 group-hover:opacity-100" />
                </a>
              ) : (
                <div className="inline-flex items-center text-xs text-slate-400 dark:text-slate-500 pt-1">
                  <Youtube className="w-4 h-4 mr-2 text-slate-400" />
                  <span>YouTube Channel (In Production)</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-slate-100 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>{footerNote}</p>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>{footerSubtext}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
