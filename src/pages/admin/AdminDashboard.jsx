import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  Rss,
  FolderKanban,
  Wrench,
  Award,
  User,
  Milestone,
  FileText,
  Mail,
  Settings,
  Image as ImageIcon,
  LogOut,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  Lock,
  ArrowRight
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import ThemeToggle from '../../components/ThemeToggle';
import ProjectManagement from './ProjectManagement';
import SkillsManagement from './SkillsManagement';
import JourneyManagement from './JourneyManagement';
import FeedManagement from './FeedManagement';
import CertificationManagement from './CertificationManagement';
import PageContentManagement from './PageContentManagement';
import MediaLibrary from './MediaLibrary';

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'home', label: 'Home Page', icon: Home },
  { id: 'feed', label: 'Feed Management', icon: Rss },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'skills', label: 'Skills & Toolbox', icon: Wrench },
  { id: 'certifications', label: 'Certifications', icon: Award },
  { id: 'about', label: 'About Page', icon: User },
  { id: 'journey', label: 'Journey', icon: Milestone },
  { id: 'resume', label: 'Resume & Education', icon: FileText },
  { id: 'contact', label: 'Contact Page', icon: Mail },
  { id: 'settings', label: 'Global Settings', icon: Settings },
  { id: 'media', label: 'Media Library', icon: ImageIcon }
];

function DashboardOverview({ onNavigate }) {
  const { skills, journey, fetchAdminList } = usePortfolio();
  const [counts, setCounts] = useState({
    projects: null,
    projectsDraft: 0,
    feedPublished: null,
    feedDraft: 0,
    certifications: null,
    media: null
  });

  useEffect(() => {
    let cancelled = false;
    Promise.all([
      fetchAdminList('/api/admin/projects').catch(() => []),
      fetchAdminList('/api/admin/feed').catch(() => []),
      fetchAdminList('/api/admin/certifications').catch(() => []),
      fetchAdminList('/api/admin/media').catch(() => [])
    ]).then(([projList, feedList, certList, mediaList]) => {
      if (cancelled) return;
      const projectsArr = Array.isArray(projList) ? projList : [];
      const feedArr = Array.isArray(feedList) ? feedList : [];
      const certArr = Array.isArray(certList) ? certList : [];
      const mediaArr = Array.isArray(mediaList) ? mediaList : [];
      setCounts({
        projects: projectsArr.length,
        projectsDraft: projectsArr.filter((p) => p.status === 'draft' || p.visibility === false).length,
        feedPublished: feedArr.filter((f) => f.status !== 'draft').length,
        feedDraft: feedArr.filter((f) => f.status === 'draft').length,
        certifications: certArr.length,
        media: mediaArr.length
      });
    });
    return () => {
      cancelled = true;
    };
  }, [fetchAdminList]);

  const cards = [
    {
      id: 'feed',
      title: 'Home Feed Entries',
      value: counts.feedPublished === null ? '—' : counts.feedPublished,
      sub: counts.feedDraft > 0 ? `${counts.feedDraft} draft` : 'Published updates & embeds',
      icon: Rss
    },
    {
      id: 'certifications',
      title: 'Verified Certifications',
      value: counts.certifications === null ? '—' : counts.certifications,
      sub: 'Synced to Home & Resume',
      icon: Award
    },
    {
      id: 'projects',
      title: 'Projects',
      value: counts.projects === null ? '—' : counts.projects,
      sub: counts.projectsDraft > 0 ? `${counts.projectsDraft} draft` : 'All catalogue projects',
      icon: FolderKanban
    },
    {
      id: 'skills',
      title: 'Skill Categories',
      value: Array.isArray(skills) ? skills.length : 0,
      sub: 'Skills & Toolbox groups',
      icon: Wrench
    },
    {
      id: 'journey',
      title: 'Journey Milestones',
      value: Array.isArray(journey) ? journey.length : 0,
      sub: 'Education & career timeline',
      icon: Milestone
    },
    {
      id: 'media',
      title: 'Media Assets',
      value: counts.media === null ? '—' : counts.media,
      sub: 'Uploaded & portfolio images',
      icon: ImageIcon
    }
  ];

  const quickLinks = [
    { id: 'home', label: 'Edit Home Hero, Strengths & Section Order' },
    { id: 'feed', label: 'Publish New Home Feed Post (Images / YouTube)' },
    { id: 'certifications', label: 'Manage Canonical Certifications' },
    { id: 'about', label: 'Edit About Bio, Profile Image & Principles' },
    { id: 'resume', label: 'Edit Resume & Education Records' },
    { id: 'contact', label: 'Edit Contact Page & Direct Links' },
    { id: 'settings', label: 'Global Site Settings, Navbar, Footer & SEO' }
  ];

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          CMS Overview
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Central control panel for all portfolio pages, dynamic Home Feed, canonical certifications, and shared media.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => onNavigate(card.id)}
              className="text-left p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 hover:border-brand-500/50 hover:bg-white dark:hover:bg-slate-800/80 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="p-2 rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                  <Icon className="w-5 h-5" />
                </span>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white font-mono">
                {card.value}
              </div>
              <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 mt-0.5">
                {card.title}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {card.sub}
              </div>
            </button>
          );
        })}
      </div>

      <div className="p-5 sm:p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 space-y-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 font-mono">
          Quick Section Access
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {quickLinks.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => onNavigate(q.id)}
              className="flex items-center justify-between px-4 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-brand-500/50 hover:text-brand-600 dark:hover:text-brand-400 transition-colors text-left"
            >
              <span>{q.label}</span>
              <ArrowRight className="w-4 h-4 flex-shrink-0 ml-2 opacity-60" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { isAdminAuthenticated, authChecking, logout, openAuthModal } = usePortfolio();
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (authChecking) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center space-y-3">
          <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-xs text-slate-500 font-mono">Verifying administrative session...</p>
        </div>
      </div>
    );
  }

  if (!isAdminAuthenticated) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Private CMS Gate
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
              This administrative dashboard is private and requires an active authenticated session.
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={openAuthModal}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-colors shadow-sm"
            >
              Enter Password to Log In
            </button>
            <Link
              to="/"
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
            >
              Return to Public Site
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-2">
      {/* CMS Top Header Bar */}
      <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white font-mono font-bold text-xs shadow-md">
            CMS
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-none">
                Admin Content Management System
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-3 h-3" />
                Active Session
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Full-site content management, Home Feed publishing, canonical certifications & media library.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 self-end md:self-center">
          <ThemeToggle />

          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            <span>View Public Site</span>
            <ExternalLink className="w-3.5 h-3.5 ml-1.5 opacity-70" />
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center px-3.5 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 hover:bg-rose-100 dark:hover:bg-rose-900/40 border border-rose-200 dark:border-rose-900/50 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5 mr-1.5" />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Control */}
      <div className="lg:hidden mb-6">
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 font-mono">
          CMS Section:
        </label>
        <div className="relative">
          <select
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
            className="w-full pl-4 pr-10 py-3 rounded-xl text-sm font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white appearance-none shadow-sm focus:border-brand-500"
          >
            {TABS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Desktop Sidebar Navigation */}
        <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-24 p-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all text-left ${
                  isActive
                    ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800/60 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-brand-500' : 'text-slate-400'}`} />
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Active Management View */}
        <main className="flex-1 w-full min-w-0 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          {activeTab === 'dashboard' && <DashboardOverview onNavigate={setActiveTab} />}
          {activeTab === 'home' && <PageContentManagement section="home" />}
          {activeTab === 'feed' && <FeedManagement />}
          {activeTab === 'projects' && <ProjectManagement />}
          {activeTab === 'skills' && <SkillsManagement />}
          {activeTab === 'certifications' && <CertificationManagement />}
          {activeTab === 'about' && <PageContentManagement section="about" />}
          {activeTab === 'journey' && <JourneyManagement />}
          {activeTab === 'resume' && <PageContentManagement section="resume" />}
          {activeTab === 'contact' && <PageContentManagement section="contact" />}
          {activeTab === 'settings' && <PageContentManagement section="settings" />}
          {activeTab === 'media' && <MediaLibrary />}
        </main>
      </div>
    </div>
  );
}
