import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Database,
  Cpu,
  Code2,
  Mail,
  CheckCircle2
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import AnimatedPortrait from '../components/AnimatedPortrait';
import HomeFeedSection from '../components/HomeFeedSection';
import VerifiedCertificationsSection from '../components/VerifiedCertificationsSection';

const ICON_MAP = {
  cyan: BarChart3,
  emerald: Cpu,
  indigo: Code2,
  amber: Database
};

const COLOR_STYLES = {
  cyan: {
    iconBox: 'bg-brand-500/10 text-brand-600 dark:text-brand-400',
    check: 'text-brand-500',
    footerText: 'text-brand-600 dark:text-brand-400'
  },
  emerald: {
    iconBox: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    check: 'text-emerald-500',
    footerText: 'text-emerald-600 dark:text-emerald-400'
  },
  indigo: {
    iconBox: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400',
    check: 'text-indigo-500',
    footerText: 'text-indigo-600 dark:text-indigo-400'
  },
  amber: {
    iconBox: 'bg-amber-500/10 text-amber-600 dark:text-amber-400',
    check: 'text-amber-500',
    footerText: 'text-amber-600 dark:text-amber-400'
  }
};

export default function Home() {
  const { personalInfo, homePage, feed, certifications } = usePortfolio();

  const badgeText = homePage?.badgeText || 'Data Analyst & Solutions Developer';
  const headlinePrefix = homePage?.headlinePrefix || 'I turn data into';
  const headlineAccent1 = homePage?.headlineAccent1 || 'intelligence';
  const headlineMiddle = homePage?.headlineMiddle || '— and intelligence into';
  const headlineAccent2 = homePage?.headlineAccent2 || 'solutions that matter';
  const bio =
    homePage?.bio ||
    `${personalInfo.bio} Grounded in statistical rigor, exploratory analytics, and machine learning, with practical engineering capability to deliver deployable systems.`;
  const anchorTags = homePage?.anchorTags || ['SQL & Power BI', 'Data Modeling & DAX', 'Python & ML Workflows'];
  const primaryCtaText = homePage?.primaryCtaText || 'Explore My Projects';
  const primaryCtaLink = homePage?.primaryCtaLink || '/projects';
  const secondaryCtaText = homePage?.secondaryCtaText || 'View Skills & Toolbox';
  const secondaryCtaLink = homePage?.secondaryCtaLink || '/skills';
  const portraitSrc = homePage?.portrait || personalInfo.portrait;
  const portraitAlt = homePage?.portraitAlt || `${personalInfo.name} - Data Analyst`;

  const strengths = homePage?.strengthsSection || {
    badge: 'Specialization & Core Architecture',
    title: 'Prioritized Technical Strengths',
    subtitle:
      'A balanced professional profile giving highest priority to Data Analytics and exploratory insight, supported by intelligent machine learning models and robust software engineering.',
    visible: true,
    cards: []
  };

  const certsConfig = homePage?.certificationsSection || {
    badge: 'Verified Credentials',
    title: 'Verified Certifications',
    subtitle:
      'Accredited credentials and coursework supporting analytical rigor, data mining, and machine learning workflows.',
    visible: true
  };

  const feedConfig = homePage?.feedSection || {
    badge: 'Activity & Updates',
    title: 'Feed',
    subtitle:
      'Updates on data analytics learning, research insights, technical experiments, ongoing projects, and milestones.',
    visible: true
  };

  const contactTeaser = homePage?.contactTeaser || {
    eyebrow: 'Ready to Collaborate',
    title: 'Looking for a Data Analyst who can translate numbers into actionable impact?',
    description:
      'I am actively seeking roles where rigorous analytical thinking, predictive modelling, and disciplined execution can move the needle.',
    primaryButtonText: `Email ${personalInfo.email}`,
    secondaryButtonText: 'Complete Contact Options',
    secondaryButtonLink: '/contact',
    visible: true
  };

  const sectionOrder = Array.isArray(homePage?.sectionOrder) && homePage.sectionOrder.length > 0
    ? homePage.sectionOrder
    : ['hero', 'strengths', 'certifications', 'feed', 'contactTeaser'];

  const renderHero = () => {
    if (homePage?.showHero === false) return null;
    return (
      <section key="hero" className="relative pt-6 sm:pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Positioning & Headlines */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>{badgeText}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                {headlinePrefix}{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-cyan-400">
                  {headlineAccent1}
                </span>{' '}
                {headlineMiddle}{' '}
                <span className="underline decoration-brand-500/40 decoration-wavy">
                  {headlineAccent2}
                </span>
                .
              </h1>

              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {bio}
              </p>

              {anchorTags.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {anchorTags.map((tag, idx) => {
                    const TagIcon = idx === 0 ? BarChart3 : idx === 1 ? Database : Cpu;
                    const iconColor =
                      idx === 0 ? 'text-brand-500' : idx === 1 ? 'text-cyan-500' : 'text-emerald-500';
                    return (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-mono"
                      >
                        <TagIcon className={`w-3.5 h-3.5 ${iconColor}`} />
                        {tag}
                      </span>
                    );
                  })}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  to={primaryCtaLink}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:-translate-y-0.5"
                >
                  <span>{primaryCtaText}</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>

                {secondaryCtaText && (
                  <Link
                    to={secondaryCtaLink}
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all hover:-translate-y-0.5"
                  >
                    {secondaryCtaText}
                  </Link>
                )}
              </div>

              <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
                <span>{personalInfo.education.degree}</span> •{' '}
                <span>
                  {personalInfo.education.institution} ({personalInfo.education.batch})
                </span>
              </div>
            </div>

            {/* Right Column: Background-Removed Cutout Portrait */}
            <div className="lg:col-span-5 flex justify-center items-end">
              <div className="relative w-full max-w-sm sm:max-w-md flex justify-center">
                <AnimatedPortrait
                  src={portraitSrc}
                  fallbackSrc="/assets/profile/Personal-portrait-cutout.png"
                  alt={portraitAlt}
                  priority={true}
                  className="max-h-[460px] sm:max-h-[520px] drop-shadow-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const renderStrengths = () => {
    if (strengths.visible === false) return null;
    const cards = Array.isArray(strengths.cards) && strengths.cards.length > 0
      ? strengths.cards
      : [];

    return (
      <section key="strengths" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          {strengths.badge && (
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60 mb-3 font-mono">
              <span>{strengths.badge}</span>
            </div>
          )}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {strengths.title}
          </h2>
          {strengths.subtitle && (
            <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
              {strengths.subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card) => {
            const colorKey = card.themeColor || 'cyan';
            const style = COLOR_STYLES[colorKey] || COLOR_STYLES.cyan;
            const CardIcon = ICON_MAP[colorKey] || BarChart3;

            return (
              <div
                key={card.id || card.title}
                className={`relative p-6 rounded-2xl flex flex-col justify-between transition-colors ${
                  card.prominent
                    ? 'border-2 border-brand-500/40 bg-gradient-to-b from-brand-50/50 to-white dark:from-brand-950/20 dark:to-slate-900 shadow-sm'
                    : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {card.badge && (
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-brand-500 text-white font-mono">
                      {card.badge}
                    </span>
                  </div>
                )}

                <div>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${style.iconBox}`}>
                    <CardIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {card.description}
                  </p>
                  {Array.isArray(card.bullets) && card.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                      {card.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-2">
                          <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 ${style.check}`} />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                {card.footerLabel && (
                  <div
                    className={`mt-6 pt-4 border-t ${
                      card.prominent
                        ? 'border-brand-200 dark:border-brand-900/40'
                        : 'border-slate-100 dark:border-slate-800'
                    }`}
                  >
                    <span className={`text-[11px] font-mono font-semibold ${style.footerText}`}>
                      {card.footerLabel}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    );
  };

  const renderCertifications = () => {
    if (certsConfig.visible === false) return null;
    return (
      <section key="certifications" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <VerifiedCertificationsSection
          certifications={certifications}
          sectionConfig={certsConfig}
        />
      </section>
    );
  };

  const renderFeed = () => {
    if (feedConfig.visible === false) return null;
    return <HomeFeedSection key="feed" feed={feed} sectionConfig={feedConfig} />;
  };

  const renderContactTeaser = () => {
    if (contactTeaser.visible === false) return null;
    return (
      <section key="contactTeaser" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-900 via-slate-800 to-brand-950 text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-400 font-mono">
              {contactTeaser.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              {contactTeaser.title}
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              {contactTeaser.description}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 transition-colors shadow"
              >
                <Mail className="w-4 h-4 mr-2 text-brand-600" />
                <span>{contactTeaser.primaryButtonText || `Email ${personalInfo.email}`}</span>
              </a>
              <Link
                to={contactTeaser.secondaryButtonLink || '/contact'}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-colors"
              >
                <span>{contactTeaser.secondaryButtonText || 'Complete Contact Options'}</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  };

  const sectionRenderers = {
    hero: renderHero,
    strengths: renderStrengths,
    certifications: renderCertifications,
    feed: renderFeed,
    contactTeaser: renderContactTeaser
  };

  return (
    <div className="space-y-24 sm:space-y-32">
      {sectionOrder.map((key) => (sectionRenderers[key] ? sectionRenderers[key]() : null))}
    </div>
  );
}
