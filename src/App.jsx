import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AdminAuthModal from './components/AdminAuthModal';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';

import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Skills from './pages/Skills';
import Journey from './pages/Journey';
import Resume from './pages/Resume';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import AdminDashboard from './pages/admin/AdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function SiteMetadataSync() {
  const { siteSettings } = usePortfolio();
  useEffect(() => {
    if (siteSettings?.defaultSeoTitle) {
      document.title = siteSettings.defaultSeoTitle;
    }
    if (siteSettings?.defaultSeoDescription) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', siteSettings.defaultSeoDescription);
      }
    }
  }, [siteSettings]);
  return null;
}

export default function App() {
  return (
    <PortfolioProvider>
      <div className="flex flex-col min-h-screen bg-surface-light dark:bg-surface-dark transition-colors duration-200">
        <ScrollToTop />
        <SiteMetadataSync />
        <Navbar />
        <main className="flex-grow pt-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/journey" element={<Journey />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <AdminAuthModal />
      </div>
    </PortfolioProvider>
  );
}
