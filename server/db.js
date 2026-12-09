import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const DB_FILE = path.join(DATA_DIR, 'portfolio-db.json');

// Ensure directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed data from verified portfolioData.js
async function getSeedData() {
  try {
    const portfolioModule = await import('../src/data/portfolioData.js');
    return {
      projects: portfolioModule.projectsData || [],
      skills: portfolioModule.skillsData || [],
      journey: portfolioModule.journeyMilestones || [],
      personalInfo: portfolioModule.personalInfo || {},
      certifications: portfolioModule.certificationsData || [],
      timelineClosingStatement: portfolioModule.timelineClosingStatement || ''
    };
  } catch (err) {
    console.warn('[DB] Could not import seed data from portfolioData.js, using default structure', err);
    return {
      projects: [],
      skills: [],
      journey: [],
      personalInfo: {},
      certifications: [],
      timelineClosingStatement: ''
    };
  }
}

// Read database
export function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    // If not exists, sync read isn't available until init, but let's handle gracefully
    return null;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('[DB] Error reading portfolio-db.json:', err);
    return null;
  }
}

// Write database atomically
export function writeDb(data) {
  try {
    const tempFile = `${DB_FILE}.tmp`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempFile, DB_FILE);
    return true;
  } catch (err) {
    console.error('[DB] Error writing portfolio-db.json:', err);
    return false;
  }
}

// Initialize database if not exists
export async function initDb() {
  if (!fs.existsSync(DB_FILE)) {
    console.log('[DB] Initializing portfolio-db.json from verified portfolio data...');
    const seed = await getSeedData();
    writeDb(seed);
    console.log('[DB] Database seeded successfully.');
  } else {
    // Ensure structure contains all expected keys
    const current = readDb();
    if (!current || !current.projects || !current.skills || !current.journey) {
      console.log('[DB] Updating database with missing default keys...');
      const seed = await getSeedData();
      writeDb({ ...seed, ...(current || {}) });
    }
  }
}

// --- PROJECT HELPERS ---
export function getProjects(onlyVisible = false) {
  const db = readDb();
  if (!db || !db.projects) return [];
  if (onlyVisible) {
    return db.projects.filter(p => p.visibility !== false);
  }
  return db.projects;
}

export function getProjectBySlug(slug) {
  const projects = getProjects();
  return projects.find(p => p.slug === slug || p.id === slug);
}

export function createProject(projectData) {
  const db = readDb();
  const id = projectData.id || projectData.slug || `proj-${Date.now()}`;
  const slug = projectData.slug || id;

  // Check unique slug
  if (db.projects.some(p => p.slug === slug)) {
    throw new Error(`A project with slug "${slug}" already exists.`);
  }

  const newProject = {
    ...projectData,
    id,
    slug,
    visibility: projectData.visibility !== false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  db.projects.unshift(newProject);
  writeDb(db);
  return newProject;
}

export function updateProject(id, updateData) {
  const db = readDb();
  const index = db.projects.findIndex(p => p.id === id || p.slug === id);
  if (index === -1) {
    throw new Error(`Project with ID "${id}" not found.`);
  }

  // Check unique slug if slug was changed
  if (updateData.slug && updateData.slug !== db.projects[index].slug) {
    if (db.projects.some((p, i) => i !== index && p.slug === updateData.slug)) {
      throw new Error(`A project with slug "${updateData.slug}" already exists.`);
    }
  }

  const updatedProject = {
    ...db.projects[index],
    ...updateData,
    updatedAt: new Date().toISOString()
  };

  db.projects[index] = updatedProject;
  writeDb(db);
  return updatedProject;
}

export function deleteProject(id) {
  const db = readDb();
  const initialLength = db.projects.length;
  db.projects = db.projects.filter(p => p.id !== id && p.slug !== id);
  if (db.projects.length === initialLength) {
    throw new Error(`Project with ID "${id}" not found.`);
  }
  writeDb(db);
  return true;
}

// --- SKILLS HELPERS ---
export function getSkills() {
  const db = readDb();
  return db && db.skills ? db.skills : [];
}

export function updateSkillsCategories(newSkillsData) {
  const db = readDb();
  db.skills = newSkillsData;
  writeDb(db);
  return db.skills;
}

// --- JOURNEY HELPERS ---
export function getJourney() {
  const db = readDb();
  return db && db.journey ? db.journey : [];
}

export function updateJourneyMilestones(newMilestones) {
  const db = readDb();
  db.journey = newMilestones;
  writeDb(db);
  return db.journey;
}

export function createJourneyMilestone(milestoneData) {
  const db = readDb();
  const id = milestoneData.id || `milestone-${Date.now()}`;
  const newMilestone = {
    ...milestoneData,
    id,
    visibility: milestoneData.visibility !== false
  };
  db.journey.push(newMilestone);
  writeDb(db);
  return newMilestone;
}

export function updateJourneyMilestone(id, updateData) {
  const db = readDb();
  const index = db.journey.findIndex(m => m.id === id);
  if (index === -1) {
    throw new Error(`Milestone with ID "${id}" not found.`);
  }
  db.journey[index] = { ...db.journey[index], ...updateData };
  writeDb(db);
  return db.journey[index];
}

export function deleteJourneyMilestone(id) {
  const db = readDb();
  const initialLen = db.journey.length;
  db.journey = db.journey.filter(m => m.id !== id);
  if (db.journey.length === initialLen) {
    throw new Error(`Milestone with ID "${id}" not found.`);
  }
  writeDb(db);
  return true;
}

