import express from 'express';
import cookieParser from 'cookie-parser';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import {
  initDb,
  getProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
  getSkills,
  updateSkillsCategories,
  getJourney,
  createJourneyMilestone,
  updateJourneyMilestone,
  deleteJourneyMilestone,
  updateJourneyMilestones
} from './db.js';

import {
  checkRateLimit,
  recordFailedAttempt,
  clearRateLimit,
  verifyAdminPassword,
  generateSessionToken,
  verifySessionToken,
  requireAdminAuth,
  COOKIE_NAME
} from './auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const UPLOAD_DIR = path.join(ROOT_DIR, 'public', 'assets', 'uploads');

// Ensure upload directory exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

// Multer storage for asset uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const cleanBase = path.basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .substring(0, 40);
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E6)}`;
    cb(null, `${cleanBase}-${uniqueSuffix}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedMime = [
    'image/jpeg',
    'image/png',
    'image/webp',
    'image/svg+xml',
    'image/gif',
    'application/pdf'
  ];
  if (allowedMime.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, WEBP, SVG, and PDF files are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const app = express();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Initialize DB on startup
initDb().catch(err => console.error('[App] Database init error:', err));

// ==========================================
// 1. AUTHENTICATION ENDPOINTS
// ==========================================

// Login
app.post('/api/admin/login', async (req, res) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const { password } = req.body;

  // Rate limiting check
  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    return res.status(429).json({ error: rateLimit.error });
  }

  if (!password) {
    return res.status(400).json({ error: 'Password is required.' });
  }

  try {
    const verification = await verifyAdminPassword(password);
    if (verification.notSetup) {
      return res.status(503).json({ error: verification.error });
    }

    if (!verification.valid) {
      const remaining = recordFailedAttempt(ip);
      const remainingMsg = remaining > 0 
        ? ` (${remaining} attempt${remaining > 1 ? 's' : ''} remaining)` 
        : '';
      return res.status(401).json({
        error: `Invalid administrative credentials${remainingMsg}.`
      });
    }

    // Success: clear rate limit and issue token
    clearRateLimit(ip);
    const token = generateSessionToken();

    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });

    return res.json({
      success: true,
      message: 'Admin session authenticated successfully.'
    });
  } catch (err) {
    console.error('[Auth Error]', err);
    return res.status(500).json({ error: 'Internal server error during authentication.' });
  }
});

// Logout
app.post('/api/admin/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production'
  });
  return res.json({ success: true, message: 'Logged out successfully.' });
});

// Check Session
app.get('/api/admin/me', (req, res) => {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token || !verifySessionToken(token)) {
    return res.status(401).json({ authenticated: false });
  }
  return res.json({ authenticated: true, role: 'admin' });
});

// ==========================================
// 2. PUBLIC DATA ENDPOINTS
// ==========================================

app.get('/api/projects', (req, res) => {
  const projects = getProjects(true);
  res.json(projects);
});

app.get('/api/projects/:slug', (req, res) => {
  const project = getProjectBySlug(req.params.slug);
  if (!project || project.visibility === false) {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json(project);
});

app.get('/api/skills', (req, res) => {
  const skills = getSkills();
  res.json(skills);
});

app.get('/api/journey', (req, res) => {
  const journey = getJourney().filter(m => m.visibility !== false);
  res.json(journey);
});

// ==========================================
// 3. PROTECTED ADMIN CMS ENDPOINTS
// ==========================================

// Projects Management
app.get('/api/admin/projects', requireAdminAuth, (req, res) => {
  const projects = getProjects(false);
  res.json(projects);
});

app.post('/api/admin/projects', requireAdminAuth, (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Project title is required.' });
    }
    if (!category || !category.trim()) {
      return res.status(400).json({ error: 'Project category is required.' });
    }

    const created = createProject(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/projects/:id', requireAdminAuth, (req, res) => {
  try {
    const updated = updateProject(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/admin/projects/:id', requireAdminAuth, (req, res) => {
  try {
    deleteProject(req.params.id);
    res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Skills Management
app.get('/api/admin/skills', requireAdminAuth, (req, res) => {
  const skills = getSkills();
  res.json(skills);
});

app.put('/api/admin/skills', requireAdminAuth, (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ error: 'Skills payload must be an array of categories.' });
    }
    const updated = updateSkillsCategories(req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Journey Management
app.get('/api/admin/journey', requireAdminAuth, (req, res) => {
  const journey = getJourney();
  res.json(journey);
});

app.post('/api/admin/journey', requireAdminAuth, (req, res) => {
  try {
    const { title, institution, period } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Milestone title is required.' });
    }
    const created = createJourneyMilestone(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/journey/:id', requireAdminAuth, (req, res) => {
  try {
    const updated = updateJourneyMilestone(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/journey', requireAdminAuth, (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ error: 'Journey payload must be an array of milestones.' });
    }
    const updated = updateJourneyMilestones(req.body);
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/admin/journey/:id', requireAdminAuth, (req, res) => {
  try {
    deleteJourneyMilestone(req.params.id);
    res.json({ success: true, message: 'Milestone deleted successfully.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Asset Upload Endpoint
app.post('/api/admin/upload', requireAdminAuth, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file provided or invalid file format.' });
  }

  // Web-accessible path served from public/
  const relativePath = `/assets/uploads/${req.file.filename}`;
  res.json({
    success: true,
    url: relativePath,
    filename: req.file.filename,
    originalName: req.file.originalname,
    size: req.file.size
  });
});

export default app;

