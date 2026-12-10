import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  projectsData as fallbackProjects,
  skillsData as fallbackSkills,
  journeyMilestones as fallbackJourney,
  certificationsData as fallbackCerts,
  personalInfo as fallbackPersonalInfo
} from '../data/portfolioData';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [projects, setProjects] = useState(fallbackProjects);
  const [skills, setSkills] = useState(fallbackSkills);
  const [journey, setJourney] = useState(fallbackJourney);
  const [feed, setFeed] = useState([]);
  const [certifications, setCertifications] = useState(fallbackCerts);
  const [homePage, setHomePage] = useState(null);
  const [aboutPage, setAboutPage] = useState(null);
  const [resumeSettings, setResumeSettings] = useState(null);
  const [contactSettings, setContactSettings] = useState(null);
  const [siteSettings, setSiteSettings] = useState(null);

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [
        projRes,
        skillsRes,
        journeyRes,
        feedRes,
        certsRes,
        homeRes,
        aboutRes,
        resumeRes,
        contactRes,
        siteRes
      ] = await Promise.all([
        fetch('/api/projects').catch(() => null),
        fetch('/api/skills').catch(() => null),
        fetch('/api/journey').catch(() => null),
        fetch('/api/feed').catch(() => null),
        fetch('/api/certifications').catch(() => null),
        fetch('/api/home').catch(() => null),
        fetch('/api/about').catch(() => null),
        fetch('/api/resume').catch(() => null),
        fetch('/api/contact').catch(() => null),
        fetch('/api/site-settings').catch(() => null)
      ]);

      if (projRes?.ok) {
        const data = await projRes.json();
        if (Array.isArray(data)) setProjects(data);
      }
      if (skillsRes?.ok) {
        const data = await skillsRes.json();
        if (Array.isArray(data) && data.length > 0) setSkills(data);
      }
      if (journeyRes?.ok) {
        const data = await journeyRes.json();
        if (Array.isArray(data)) setJourney(data);
      }
      if (feedRes?.ok) {
        const data = await feedRes.json();
        if (Array.isArray(data)) setFeed(data);
      }
      if (certsRes?.ok) {
        const data = await certsRes.json();
        if (Array.isArray(data)) setCertifications(data);
      }
      if (homeRes?.ok) {
        const data = await homeRes.json();
        if (data && typeof data === 'object') setHomePage(data);
      }
      if (aboutRes?.ok) {
        const data = await aboutRes.json();
        if (data && typeof data === 'object') setAboutPage(data);
      }
      if (resumeRes?.ok) {
        const data = await resumeRes.json();
        if (data && typeof data === 'object') setResumeSettings(data);
      }
      if (contactRes?.ok) {
        const data = await contactRes.json();
        if (data && typeof data === 'object') setContactSettings(data);
      }
      if (siteRes?.ok) {
        const data = await siteRes.json();
        if (data && typeof data === 'object') setSiteSettings(data);
      }
    } catch (err) {
      console.warn('[PortfolioContext] Failed to load remote data, using local fallback', err);
    }
  }, []);

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/me');
      if (res.ok) {
        const data = await res.json();
        setIsAdminAuthenticated(!!data.authenticated);
        return !!data.authenticated;
      }
      setIsAdminAuthenticated(false);
      return false;
    } catch {
      setIsAdminAuthenticated(false);
      return false;
    } finally {
      setAuthChecking(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    checkAuth();
  }, [fetchData, checkAuth]);

  const login = async (password) => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Authentication failed');
      setIsAdminAuthenticated(true);
      setIsAuthModalOpen(false);
      await fetchData();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch {
      // ignore
    } finally {
      setIsAdminAuthenticated(false);
    }
  };

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  // Derived personalInfo synced with siteSettings & resumeSettings
  const personalInfo = {
    ...fallbackPersonalInfo,
    name: siteSettings?.ownerName || fallbackPersonalInfo.name,
    role: siteSettings?.role || fallbackPersonalInfo.role,
    tagline: siteSettings?.tagline || fallbackPersonalInfo.tagline,
    email: contactSettings?.email || siteSettings?.email || fallbackPersonalInfo.email,
    availability: siteSettings?.availability || fallbackPersonalInfo.availability,
    portrait: homePage?.portrait || fallbackPersonalInfo.portrait,
    aboutPortrait: aboutPage?.portrait || fallbackPersonalInfo.aboutPortrait,
    education: resumeSettings?.educationRecords?.[0] || fallbackPersonalInfo.education,
    socials: {
      github: contactSettings?.github || siteSettings?.socials?.github || fallbackPersonalInfo.socials.github,
      linkedin: contactSettings?.linkedin || siteSettings?.socials?.linkedin || fallbackPersonalInfo.socials.linkedin,
      youtube: contactSettings?.youtube || siteSettings?.socials?.youtube || null,
      email: contactSettings?.email || siteSettings?.email || fallbackPersonalInfo.email
    }
  };

  // --- ADMIN CRUD HELPERS ---
  const fetchAdminList = async (endpoint) => {
    const res = await fetch(endpoint);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to load data');
    return data;
  };

  // Projects
  const saveProject = async (projectData, isEdit = false) => {
    const url = isEdit ? `/api/admin/projects/${projectData.id || projectData.slug}` : '/api/admin/projects';
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save project');
    await fetchData();
    return data;
  };

  const removeProject = async (id) => {
    const res = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete project');
    await fetchData();
    return data;
  };

  // Skills
  const saveSkills = async (updatedSkillsData) => {
    const res = await fetch('/api/admin/skills', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedSkillsData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save skills');
    setSkills(data);
    await fetchData();
    return data;
  };

  // Journey
  const saveJourneyMilestone = async (milestoneData, isEdit = false) => {
    const url = isEdit ? `/api/admin/journey/${milestoneData.id}` : '/api/admin/journey';
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(milestoneData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save milestone');
    await fetchData();
    return data;
  };

  const saveAllJourney = async (updatedMilestones) => {
    const res = await fetch('/api/admin/journey', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedMilestones)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to reorder journey');
    await fetchData();
    return data;
  };

  const removeJourneyMilestone = async (id) => {
    const res = await fetch(`/api/admin/journey/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete milestone');
    await fetchData();
    return data;
  };

  // Home Feed
  const saveFeedItem = async (feedData, isEdit = false) => {
    const url = isEdit ? `/api/admin/feed/${feedData.id}` : '/api/admin/feed';
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feedData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save feed entry');
    await fetchData();
    return data;
  };

  const reorderFeed = async (orderedIds) => {
    const res = await fetch('/api/admin/feed/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderedIds })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to reorder feed');
    await fetchData();
    return data;
  };

  const removeFeedItem = async (id) => {
    const res = await fetch(`/api/admin/feed/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete feed entry');
    await fetchData();
    return data;
  };

  // Certifications
  const saveCertification = async (certData, isEdit = false) => {
    const url = isEdit ? `/api/admin/certifications/${certData.id}` : '/api/admin/certifications';
    const method = isEdit ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(certData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save certification');
    await fetchData();
    return data;
  };

  const reorderCertifications = async (orderedIds) => {
    const res = await fetch('/api/admin/certifications/reorder', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderedIds })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to reorder certifications');
    await fetchData();
    return data;
  };

  const removeCertification = async (id) => {
    const res = await fetch(`/api/admin/certifications/${id}`, { method: 'DELETE' });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete certification');
    await fetchData();
    return data;
  };

  // Page & Global Settings
  const saveSectionSettings = async (endpoint, payload) => {
    const res = await fetch(endpoint, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save settings');
    await fetchData();
    return data;
  };

  // Media Library
  const uploadAsset = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to upload asset');
    return data;
  };

  const deleteMediaItem = async (url) => {
    const res = await fetch('/api/admin/media', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete media');
    return data;
  };

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        skills,
        journey,
        feed,
        certifications,
        homePage,
        aboutPage,
        resumeSettings,
        contactSettings,
        siteSettings,
        personalInfo,
        authChecking,
        isAdminAuthenticated,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        checkAuth,
        login,
        logout,
        refreshData: fetchData,
        fetchAdminList,
        saveProject,
        removeProject,
        saveSkills,
        saveJourneyMilestone,
        saveAllJourney,
        removeJourneyMilestone,
        saveFeedItem,
        reorderFeed,
        removeFeedItem,
        saveCertification,
        reorderCertifications,
        removeCertification,
        saveHomePage: (p) => saveSectionSettings('/api/admin/home', p),
        saveAboutPage: (p) => saveSectionSettings('/api/admin/about', p),
        saveResumeSettings: (p) => saveSectionSettings('/api/admin/resume', p),
        saveContactSettings: (p) => saveSectionSettings('/api/admin/contact', p),
        saveSiteSettings: (p) => saveSectionSettings('/api/admin/site-settings', p),
        uploadAsset,
        deleteMediaItem
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}
