import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Database,
  Cpu,
  Code2,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  CheckCircle2
} from 'lucide-react';
import { personalInfo, skillsData } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import ProjectCard from '../components/ProjectCard';
import AnimatedPortrait from '../components/AnimatedPortrait';

export default function Home() {
  const { projects: projectsData } = usePortfolio();
  return (
    <div className="space-y-24 sm:space-y-32">
      {/* HERO SECTION */}
      <section className="relative pt-6 sm:pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Positioning & Headlines */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Domain Positioning Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-600 dark:text-brand-400 border border-brand-500/20 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Data Analyst & Solutions Developer</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                I turn data into <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-cyan-400">intelligence</span> — and intelligence into <span className="underline decoration-brand-500/40 decoration-wavy">solutions that matter</span>.
              </h1>

              {/* Refined Narrative Copy */}
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {personalInfo.bio} Grounded in statistical rigor, exploratory analytics, and machine learning, with practical engineering capability to deliver deployable systems.
              </p>

              {/* Core Analytical Anchor Badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-mono">
                  <BarChart3 className="w-3.5 h-3.5 text-brand-500" />
                  SQL & Power BI
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-mono">
                  <Database className="w-3.5 h-3.5 text-cyan-500" />
                  Data Modeling & DAX
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-mono">
                  <Cpu className="w-3.5 h-3.5 text-emerald-500" />
                  Python & ML Workflows
                </span>
              </div>

              {/* CTA Group */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-semibold text-white bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:-translate-y-0.5"
                >
                  <span>Explore My Projects</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>

                <Link
                  to="/skills"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl text-base font-semibold text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all hover:-translate-y-0.5"
                >
                  View Skills & Toolbox
                </Link>
              </div>

              {/* Quick Academic Affiliation */}
              <div className="pt-2 text-xs text-slate-500 dark:text-slate-400">
                <span>{personalInfo.education.degree}</span> • <span>{personalInfo.education.institution} ({personalInfo.education.batch})</span>
              </div>
            </div>

            {/* Right Column: Background-Removed Cutout Portrait */}
            <div className="lg:col-span-5 flex justify-center items-end">
              <div className="relative w-full max-w-sm sm:max-w-md flex justify-center">
                <AnimatedPortrait
                  src={personalInfo.portrait}
                  fallbackSrc="/assets/profile/Personal-portrait-cutout.png"
                  alt="Kowsekhan K R - Data Analyst"
                  priority={true}
                  className="max-h-[460px] sm:max-h-[520px] drop-shadow-xl"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES: ANCHORED IN DATA ANALYTICS & DATA SCIENCE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60 mb-3 font-mono">
            <span>Specialization & Core Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Prioritized Technical Strengths
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-400">
            A balanced professional profile giving highest priority to Data Analytics and exploratory insight, supported by intelligent machine learning models and robust software engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Data Analytics (Primary Highlight) */}
          <div className="relative p-6 rounded-2xl border-2 border-brand-500/40 bg-gradient-to-b from-brand-50/50 to-white dark:from-brand-950/20 dark:to-slate-900 shadow-sm flex flex-col justify-between">
            <div className="absolute top-4 right-4">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-brand-500 text-white font-mono">
                Primary
              </span>
            </div>
            <div>
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-600 dark:text-brand-400 mb-4">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Data Analytics
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Deriving clear business metrics through advanced SQL, Power BI dashboards, dimensional modeling, and exploratory data analysis.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                  <span>Complex SQL queries, CTEs & Aggregations</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                  <span>Power BI, DAX & Star/Galaxy Schemas</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-500 flex-shrink-0" />
                  <span>Pandas & NumPy data wrangling</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-brand-200 dark:border-brand-900/40">
              <span className="text-[11px] font-mono text-brand-600 dark:text-brand-400 font-semibold">
                Core Portfolio Focus
              </span>
            </div>
          </div>

          {/* Card 2: Data Science & ML */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-4">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Data Science & ML
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Training statistical and predictive models using scikit-learn, regression algorithms, feature engineering, and cross-validation pipelines.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  <span>Regression & Classification pipelines</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  <span>Feature scaling & model evaluation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                  <span>Predictive degradation & telemetry models</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                Predictive Intelligence
              </span>
            </div>
          </div>

          {/* Card 3: Software Engineering (Supporting) */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Software Engineering
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Supporting ability to turn analytical algorithms into real applications via React, Node.js, and Django REST APIs.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                  <span>React frontend applications & state</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                  <span>Django REST & Express backend APIs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                  <span>Clean modular architecture & Git</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-mono text-indigo-600 dark:text-indigo-400 font-semibold">
                Applied Execution
              </span>
            </div>
          </div>

          {/* Card 4: Databases & Tools */}
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-4">
                <Database className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Databases & Tooling
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Relational schema modeling with MySQL, document persistence with MongoDB, and reproducible Jupyter workflows.
              </p>
              <ul className="mt-4 space-y-2 text-xs text-slate-700 dark:text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>MySQL schema design & queries</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>MongoDB collections & aggregation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>Jupyter, Colab & VS Code setups</span>
                </li>
              </ul>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400 font-semibold">
                Data Foundations
              </span>
            </div>
          </div>

        </div>
      </section>


      {/* FEATURED PROJECTS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60 mb-2 font-mono">
              <span>Verified Project Work</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Selected Technical Projects
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-400 max-w-xl">
              Concrete implementations featuring financial intelligence dashboards, predictive telemetry models, and developer tooling.
            </p>
          </div>

          <Link
            to="/projects"
            className="inline-flex items-center text-sm font-semibold text-brand-600 dark:text-brand-400 hover:text-brand-700 dark:hover:text-brand-300"
          >
            <span>View Full Project Catalogue ({projectsData.length})</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* DIRECT CONTACT TEASER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-900 via-slate-800 to-brand-950 text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="max-w-2xl relative z-10 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-400 font-mono">
              Ready to Collaborate
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Looking for a Data Analyst who can translate numbers into actionable impact?
            </h2>
            <p className="text-slate-300 text-base leading-relaxed">
              I am actively seeking roles where rigorous analytical thinking, predictive modelling, and disciplined execution can move the needle.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-slate-900 bg-white hover:bg-slate-100 transition-colors shadow"
              >
                <Mail className="w-4 h-4 mr-2 text-brand-600" />
                <span>Email {personalInfo.email}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-colors"
              >
                <span>Complete Contact Options</span>
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
