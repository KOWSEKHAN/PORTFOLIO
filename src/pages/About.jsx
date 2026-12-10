import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BarChart3,
  Cpu,
  Code2,
  ArrowRight,
  Compass,
  FileCheck2,
  MapPin
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import PageHeader from '../components/PageHeader';
import AnimatedPortrait from '../components/AnimatedPortrait';

const SECTION_ICONS = {
  BarChart3: { Icon: BarChart3, color: 'text-brand-500' },
  Cpu: { Icon: Cpu, color: 'text-emerald-500' },
  Code2: { Icon: Code2, color: 'text-indigo-500' }
};

export default function About() {
  const { personalInfo, aboutPage } = usePortfolio();

  const badge = aboutPage?.badge || 'Professional Profile';
  const title = aboutPage?.title || 'Analytical Precision, Practical Solutions';
  const description =
    aboutPage?.description ||
    'A look into my academic background, analytical methodology, and motivation for turning complex data into clear operational decisions.';
  const portraitSrc = aboutPage?.portrait || personalInfo.aboutPortrait || '/assets/profile/about-profile.png';
  const portraitAlt = aboutPage?.portraitAlt || `${personalInfo.name} - Professional Profile`;
  const roleLabel = aboutPage?.roleLabel || 'Data Analyst & AI/DS Engineer';
  const philosophyTitle = aboutPage?.philosophyTitle || 'Analytical Philosophy';
  const philosophyQuote =
    aboutPage?.philosophyQuote ||
    '"Data analysis is more than calculating aggregates — it is the discipline of questioning assumptions, verifying data integrity at the grain, and creating visualizations that answer the underlying decision question immediately."';
  const showPortrait = aboutPage?.showPortrait !== false;
  const showPhilosophy = aboutPage?.showPhilosophy !== false;

  const sections =
    Array.isArray(aboutPage?.sections) && aboutPage.sections.length > 0
      ? aboutPage.sections.filter((s) => s.visible !== false)
      : [
          {
            id: 'about-focus',
            title: 'My Technical Focus',
            icon: 'BarChart3',
            paragraphs: [
              'I am an undergraduate in Artificial Intelligence and Data Science at Kalaignar Karunanidhi Institute of Technology (KIT) in Coimbatore, graduating in 2026. My academic journey and project work are centered around one primary passion: transforming structured and unstructured datasets into clear, actionable intelligence.',
              'While my degree covers the full spectrum of machine learning and modern computing, I have deliberately shaped my portfolio to emphasize Data Analytics first. I believe that before any machine learning algorithm is trained, an organization must truly understand its data through rigorous exploratory analysis, metric definition, and transparent dimensional modeling.'
            ],
            cards: []
          }
        ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <PageHeader badge={badge} title={title} description={description} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Portrait & Key Facts */}
        <div className="lg:col-span-5 space-y-6">
          {showPortrait && (
            <div className="flex justify-center">
              <AnimatedPortrait
                src={portraitSrc}
                alt={portraitAlt}
                priority={true}
                className="max-h-[500px] w-auto drop-shadow-xl"
              />
            </div>
          )}

          {/* Key Academic & Identity Details */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {personalInfo.name}
              </h3>
              <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                {roleLabel}
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-brand-500" />
                <span>
                  {personalInfo.education.degree} ({personalInfo.education.batch})
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-500" />
                <span>
                  {personalInfo.education.institution}, {personalInfo.education.location}
                </span>
              </div>
              {personalInfo.education.verifiedGpa && (
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-emerald-500" />
                  <span>Provisional Academic Standing: {personalInfo.education.verifiedGpa}</span>
                </div>
              )}
            </div>

            <div className="pt-2">
              <Link
                to="/journey"
                className="inline-flex items-center text-xs font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700"
              >
                <span>Explore Academic Timeline & Marksheets</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Link>
            </div>
          </div>

          {/* Core Mindset Card */}
          {showPhilosophy && (
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 font-mono">
                <Compass className="w-4 h-4" />
                <span>{philosophyTitle}</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
                {philosophyQuote}
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Detailed Narrative */}
        <div className="lg:col-span-7 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          {sections.map((section) => {
            const iconMeta = SECTION_ICONS[section.icon] || SECTION_ICONS.BarChart3;
            const SectionIcon = iconMeta.Icon;
            return (
              <div key={section.id || section.title} className="space-y-4">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                  <SectionIcon className={`w-6 h-6 ${iconMeta.color}`} />
                  <span>{section.title}</span>
                </h2>
                {Array.isArray(section.paragraphs) &&
                  section.paragraphs.map((para, pIdx) => <p key={pIdx}>{para}</p>)}
                {Array.isArray(section.cards) && section.cards.length > 0 && (
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
                    {section.cards.map((card, cIdx) => (
                      <li
                        key={cIdx}
                        className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
                      >
                        <span className="font-semibold text-slate-900 dark:text-white block mb-1">
                          {card.title}
                        </span>
                        {card.description}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}

          {/* Quick Action Navigation */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-4">
            <Link
              to="/projects"
              className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-colors"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
            <Link
              to="/skills"
              className="inline-flex items-center px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              <span>View Technical Toolbox</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
