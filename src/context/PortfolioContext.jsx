import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  projectsData as fallbackProjects,
  skillsData as fallbackSkills,
  journeyMilestones as fallbackJourney,
  personalInfo
} from '../data/portfolioData';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [projects, setProjects] = useState(fallbackProjects);
  const [skills, setSkills] = useState(fallbackSkills);
  const [journey, setJourney] = useState(fallbackJourney);
  const [loading, setLoading] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authChecking, setAuthChecking] = useState(true);

  // Fetch public data
  const fetchData = useCallback(async () => {
    try {
      const [projRes, skillsRes, journeyRes] = await Promise.all([
        fetch('/api/projects').catch(() => null),
        fetch('/api/skills').catch(() => null),
        fetch('/api/journey').catch(() => null)
      ]);

      if (projRes && projRes.ok) {
        const data = await projRes.json();
        if (Array.isArray(data) && data.length > 0) {
          setProjects(data);
        }
      }

      if (skillsRes && skillsRes.ok) {
        const data = await skillsRes.json();
        if (Array.isArray(data) && data.length > 0) {
          setSkills(data);
        }
      }

      if (journeyRes && journeyRes.ok) {
        const data = await journeyRes.json();
        if (Array.isArray(data) && data.length > 0) {
          setJourney(data);
        }
      }
    } catch (err) {
      console.warn('[PortfolioContext] Failed to load remote data, using local fallback', err);
    }
  }, []);

  // Check admin session
  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/me');
      if (res.ok) {
        const data = await res.json();
        setIsAdminAuthenticated(!!data.authenticated);
        return !!data.authenticated;
      } else {
        setIsAdminAuthenticated(false);
        return false;
      }
    } catch (err) {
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

  // Admin login action
  const login = async (password) => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Authentication failed');
      }
      setIsAdminAuthenticated(true);
      setIsAuthModalOpen(false);
      await fetchData();
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Admin logout action
  const logout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
    } catch (e) {
      // ignore
    } finally {
      setIsAdminAuthenticated(false);
    }
  };

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  // --- CRUD HELPERS FOR ADMIN ---

  // Project CRUD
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

  // Skills CRUD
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

  // Journey CRUD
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

  // Upload Asset helper
  const uploadAsset = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      body: formData
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to upload asset');
    return data; // { url, filename, size }
  };

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        skills,
        journey,
        personalInfo,
        loading,
        authChecking,
        isAdminAuthenticated,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        checkAuth,
        login,
        logout,
        refreshData: fetchData,
        saveProject,
        removeProject,
        saveSkills,
        saveJourneyMilestone,
        saveAllJourney,
        removeJourneyMilestone,
        uploadAsset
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

