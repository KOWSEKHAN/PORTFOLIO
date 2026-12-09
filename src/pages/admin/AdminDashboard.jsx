import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  FolderKanban,
  Wrench,
  Milestone,
  LogOut,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  Layers,
  Lock
} from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import ThemeToggle from '../../components/ThemeToggle';
import ProjectManagement from './ProjectManagement';
import SkillsManagement from './SkillsManagement';
import JourneyManagement from './JourneyManagement';

export default function AdminDashboard() {
  const { isAdminAuthenticated, authChecking, logout, openAuthModal } = usePortfolio();
  const [activeTab, setActiveTab] = useState('projects'); // 'projects' | 'skills' | 'journey'
  const navigate = useNavigate();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  // If checking authentication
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

  // If not authenticated, show unauthorized gate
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

  const tabs = [
    { id: 'projects', label: '1. Projects', icon: FolderKanban, countName: 'Projects' },
    { id: 'skills', label: '2. Skills & Toolbox', icon: Wrench, countName: 'Categories' },
    { id: 'journey', label: '3. Journey', icon: Milestone, countName: 'Milestones' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 pt-2">
      {/* CMS Top Header Bar */}
      <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-cyan-400 flex items-center justify-center text-white font-mono font-bold text-xs shadow-md">
            CMS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-none">
                Admin Content Management System
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                <ShieldCheck className="w-3 h-3" />
                Active Session
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Direct live content editing for Projects, Skills, and Journey milestones.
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

      {/* Main CMS Navigation Controls */}
      <div className="mb-8">
        {/* Desktop & Tablet Tabs */}
        <div className="hidden sm:flex items-center p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 gap-1.5">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm border border-slate-200/80 dark:border-slate-750'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-white/50 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-brand-500' : 'text-slate-400'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Mobile Dropdown Control */}
        <div className="sm:hidden">
          <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 font-mono">
            CMS Section:
          </label>
          <div className="relative">
            <select
              value={activeTab}
              onChange={(e) => setActiveTab(e.target.value)}
              className="w-full pl-4 pr-10 py-3 rounded-xl text-sm font-semibold bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white appearance-none shadow-sm focus:border-brand-500"
            >
              <option value="projects">1. Projects Management</option>
              <option value="skills">2. Skills & Toolbox</option>
              <option value="journey">3. Journey Timeline</option>
            </select>
            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Active Management View */}
      <main className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
        {activeTab === 'projects' && <ProjectManagement />}
        {activeTab === 'skills' && <SkillsManagement />}
        {activeTab === 'journey' && <JourneyManagement />}
      </main>
    </div>
  );
}

