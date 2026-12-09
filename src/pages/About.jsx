import React from 'react';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  BarChart3,
  Cpu,
  Code2,
  CheckCircle2,
  ArrowRight,
  Database,
  Compass,
  FileCheck2,
  MapPin
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import PageHeader from '../components/PageHeader';
import AnimatedPortrait from '../components/AnimatedPortrait';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
      <PageHeader
        badge="Professional Profile"
        title="Analytical Precision, Practical Solutions"
        description="A look into my academic background, analytical methodology, and motivation for turning complex data into clear operational decisions."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Portrait & Key Facts */}
        <div className="lg:col-span-5 space-y-6">
          {/* Natural Cutout Portrait without card frame */}
          <div className="flex justify-center">
            <AnimatedPortrait
              src={personalInfo.aboutPortrait || "/assets/profile/about-profile.png"}
              alt="Kowsekhan K R - Professional Profile"
              priority={true}
              className="max-h-[500px] w-auto drop-shadow-xl"
            />
          </div>

          {/* Key Academic & Identity Details */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm p-6 space-y-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {personalInfo.name}
              </h3>
              <p className="text-sm font-medium text-brand-600 dark:text-brand-400">
                Data Analyst & AI/DS Engineer
              </p>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800 pt-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-brand-500" />
                  <span>B.Tech in AI & Data Science (2022–2026)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-brand-500" />
                  <span>Kalaignar Karunanidhi Institute of Technology (KIT), Coimbatore</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-emerald-500" />
                  <span>Provisional Academic Standing: Semester 8 GPA 8.36</span>
                </div>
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
          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400 font-mono">
              <Compass className="w-4 h-4" />
              <span>Analytical Philosophy</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
              "Data analysis is more than calculating aggregates — it is the discipline of questioning assumptions, verifying data integrity at the grain, and creating visualizations that answer the underlying decision question immediately."
            </p>
          </div>
        </div>

        {/* Right Column: Detailed Narrative */}
        <div className="lg:col-span-7 space-y-8 text-slate-700 dark:text-slate-300 leading-relaxed">
          
          {/* Section 1: Introduction */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <BarChart3 className="w-6 h-6 text-brand-500" />
              <span>My Technical Focus</span>
            </h2>
            <p>
              I am an undergraduate in <strong>Artificial Intelligence and Data Science</strong> at <strong>Kalaignar Karunanidhi Institute of Technology (KIT)</strong> in Coimbatore, graduating in 2026. My academic journey and project work are centered around one primary passion: <strong>transforming structured and unstructured datasets into clear, actionable intelligence</strong>.
            </p>
            <p>
              While my degree covers the full spectrum of machine learning and modern computing, I have deliberately shaped my portfolio to emphasize <strong>Data Analytics</strong> first. I believe that before any machine learning algorithm is trained, an organization must truly understand its data through rigorous exploratory analysis, metric definition, and transparent dimensional modeling.
            </p>
          </div>

          {/* Section 2: How I Bridge Data & Engineering */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <Cpu className="w-6 h-6 text-emerald-500" />
              <span>How Analytics Meets Machine Learning</span>
            </h2>
            <p>
              My background in Data Science and Machine Learning strengthens my analytical capabilities. When analyzing customer retention or vehicular telemetry, I look beyond simple historical averages:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
              <li className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <span className="font-semibold text-slate-900 dark:text-white block mb-1">Feature Engineering</span>
                Deriving meaningful interaction variables and temporal ratios rather than relying on raw numbers.
              </li>
              <li className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <span className="font-semibold text-slate-900 dark:text-white block mb-1">Model Validation</span>
                Preventing data leakage and verifying true generalizability using cross-validation and confusion matrices.
              </li>
              <li className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <span className="font-semibold text-slate-900 dark:text-white block mb-1">Dimensional Schemas</span>
                Structuring Star and Galaxy schemas in Power BI and SQL to deliver sub-second report responsiveness.
              </li>
              <li className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
                <span className="font-semibold text-slate-900 dark:text-white block mb-1">Production Delivery</span>
                Wrapping analytical models in REST APIs and React frontends so stakeholders can use them effortlessly.
              </li>
            </ul>
          </div>

          {/* Section 3: Engineering as a Supporting Capability */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
              <Code2 className="w-6 h-6 text-indigo-500" />
              <span>Software Development as an Enabler</span>
            </h2>
            <p>
              I do not position myself as a pure software architect; rather, software development is my supporting instrument. By knowing Python, React, JavaScript, and backend frameworks like Django REST and Node.js, I can bridge the gap between a standalone Jupyter notebook and an interactive production dashboard.
            </p>
            <p>
              Whether building an interactive execution tracer like the <em>Python Code Visualizer</em> or a fleet monitoring UI for predictive tyre analytics, I build tools that make analytical findings directly usable.
            </p>
          </div>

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
