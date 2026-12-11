import express from 'express';
import cookieParser from 'cookie-parser';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import {
  getSupabaseClient,
  isSupabaseConfigured,
  SUPABASE_BUCKET
} from './supabase.js';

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
  updateJourneyMilestones,
  getFeed,
  createFeedItem,
  updateFeedItem,
  reorderFeedItems,
  deleteFeedItem,
  getCertifications,
  createCertification,
  updateCertification,
  reorderCertifications,
  deleteCertification,
  getSection,
  updateHomePage,
  updateAboutPage,
  updateResumeSettings,
  updateContactSettings,
  updateSiteSettings,
  recordUploadedMedia,
  getMediaLibrary,
  deleteMediaAsset,
  UPLOAD_DIR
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

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.svg', '.gif', '.pdf']);
const ALLOWED_MIMES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/svg+xml',
  'image/gif',
  'application/pdf'
]);

// Multer memory storage for direct Supabase Storage or local fallback
const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ALLOWED_MIMES.has(file.mimetype) && ALLOWED_EXTENSIONS.has(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, WEBP, SVG, GIF, and PDF files are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');

// Security headers (compatible with Vite assets, React routing, and YouTube nocookie embeds)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  if (process.env.NODE_ENV === 'production' && req.secure) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  }
  next();
});

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Initialize DB on startup
initDb().catch(err => console.error('[App] Database init error:', err));

// ==========================================
// 1. AUTHENTICATION ENDPOINTS
// ==========================================

app.post('/api/admin/login', async (req, res) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const { password } = req.body;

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

    clearRateLimit(ip);
    const token = generateSessionToken();

    res.cookie(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 24 * 60 * 60 * 1000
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

app.post('/api/admin/logout', (req, res) => {
  res.clearCookie(COOKIE_NAME, {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production'
  });
  return res.json({ success: true, message: 'Logged out successfully.' });
});

app.get('/api/admin/me', (req, res) => {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token || !verifySessionToken(token)) {
    return res.status(401).json({ authenticated: false });
  }
  return res.json({ authenticated: true, role: 'admin' });
});

// ==========================================
// 2. PUBLIC DATA ENDPOINTS (PUBLISHED/VISIBLE ONLY)
// ==========================================

app.get('/api/projects', (req, res) => {
  res.json(getProjects(true));
});

app.get('/api/projects/:slug', (req, res) => {
  const project = getProjectBySlug(req.params.slug);
  if (!project || project.visibility === false || project.status === 'draft') {
    return res.status(404).json({ error: 'Project not found' });
  }
  res.json(project);
});

app.get('/api/skills', (req, res) => {
  res.json(getSkills());
});

app.get('/api/journey', (req, res) => {
  res.json(getJourney(true));
});

app.get('/api/feed', (req, res) => {
  res.json(getFeed(true));
});

app.get('/api/certifications', (req, res) => {
  res.json(getCertifications(true));
});

app.get('/api/home', (req, res) => {
  res.json(getSection('homePage') || {});
});

app.get('/api/about', (req, res) => {
  res.json(getSection('aboutPage') || {});
});

app.get('/api/resume', (req, res) => {
  res.json(getSection('resumeSettings') || {});
});

app.get('/api/contact', (req, res) => {
  res.json(getSection('contactSettings') || {});
});

app.get('/api/site-settings', (req, res) => {
  res.json(getSection('siteSettings') || {});
});

// ==========================================
// 3. PROTECTED ADMIN CMS ENDPOINTS
// ==========================================

// --- Projects Management ---
app.get('/api/admin/projects', requireAdminAuth, (req, res) => {
  res.json(getProjects(false));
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
    res.status(201).json(createProject(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/projects/:id', requireAdminAuth, (req, res) => {
  try {
    res.json(updateProject(req.params.id, req.body));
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

// --- Skills Management ---
app.get('/api/admin/skills', requireAdminAuth, (req, res) => {
  res.json(getSkills());
});

app.put('/api/admin/skills', requireAdminAuth, (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ error: 'Skills payload must be an array of categories.' });
    }
    res.json(updateSkillsCategories(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Journey Management ---
app.get('/api/admin/journey', requireAdminAuth, (req, res) => {
  res.json(getJourney(false));
});

app.post('/api/admin/journey', requireAdminAuth, (req, res) => {
  try {
    const { title } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Milestone title is required.' });
    }
    res.status(201).json(createJourneyMilestone(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/journey/:id', requireAdminAuth, (req, res) => {
  try {
    res.json(updateJourneyMilestone(req.params.id, req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/journey', requireAdminAuth, (req, res) => {
  try {
    if (!Array.isArray(req.body)) {
      return res.status(400).json({ error: 'Journey payload must be an array of milestones.' });
    }
    res.json(updateJourneyMilestones(req.body));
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

// --- Home Feed Management ---
app.get('/api/admin/feed', requireAdminAuth, (req, res) => {
  res.json(getFeed(false));
});

app.post('/api/admin/feed', requireAdminAuth, (req, res) => {
  try {
    res.status(201).json(createFeedItem(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/feed/reorder', requireAdminAuth, (req, res) => {
  try {
    if (!Array.isArray(req.body?.orderedIds)) {
      return res.status(400).json({ error: 'orderedIds array is required.' });
    }
    res.json(reorderFeedItems(req.body.orderedIds));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/feed/:id', requireAdminAuth, (req, res) => {
  try {
    res.json(updateFeedItem(req.params.id, req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/admin/feed/:id', requireAdminAuth, (req, res) => {
  try {
    deleteFeedItem(req.params.id);
    res.json({ success: true, message: 'Feed entry deleted successfully.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Certifications Management ---
app.get('/api/admin/certifications', requireAdminAuth, (req, res) => {
  res.json(getCertifications(false));
});

app.post('/api/admin/certifications', requireAdminAuth, (req, res) => {
  try {
    res.status(201).json(createCertification(req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/certifications/reorder', requireAdminAuth, (req, res) => {
  try {
    if (!Array.isArray(req.body?.orderedIds)) {
      return res.status(400).json({ error: 'orderedIds array is required.' });
    }
    res.json(reorderCertifications(req.body.orderedIds));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/admin/certifications/:id', requireAdminAuth, (req, res) => {
  try {
    res.json(updateCertification(req.params.id, req.body));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.delete('/api/admin/certifications/:id', requireAdminAuth, (req, res) => {
  try {
    deleteCertification(req.params.id);
    res.json({ success: true, message: 'Certification deleted successfully.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Page & Global Settings Management ---
app.get('/api/admin/home', requireAdminAuth, (req, res) => {
  res.json(getSection('homePage') || {});
});
app.put('/api/admin/home', requireAdminAuth, (req, res) => {
  try {
    res.json(updateHomePage(req.body || {}));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/admin/about', requireAdminAuth, (req, res) => {
  res.json(getSection('aboutPage') || {});
});
app.put('/api/admin/about', requireAdminAuth, (req, res) => {
  try {
    res.json(updateAboutPage(req.body || {}));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/admin/resume', requireAdminAuth, (req, res) => {
  res.json(getSection('resumeSettings') || {});
});
app.put('/api/admin/resume', requireAdminAuth, (req, res) => {
  try {
    res.json(updateResumeSettings(req.body || {}));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/admin/contact', requireAdminAuth, (req, res) => {
  res.json(getSection('contactSettings') || {});
});
app.put('/api/admin/contact', requireAdminAuth, (req, res) => {
  try {
    res.json(updateContactSettings(req.body || {}));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/admin/site-settings', requireAdminAuth, (req, res) => {
  res.json(getSection('siteSettings') || {});
});
app.put('/api/admin/site-settings', requireAdminAuth, (req, res) => {
  try {
    res.json(updateSiteSettings(req.body || {}));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// --- Media Library & Upload ---
app.get('/api/admin/media', requireAdminAuth, async (req, res) => {
  try {
    res.json(await getMediaLibrary());
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/media', requireAdminAuth, async (req, res) => {
  try {
    const url = req.body?.url || req.query?.url;
    await deleteMediaAsset(url);
    res.json({ success: true, message: 'Media file deleted successfully.' });
  } catch (err) {
    const statusCode = err.message && err.message.startsWith('Cannot delete:') ? 409 : 400;
    res.status(statusCode).json({ error: err.message });
  }
});

app.post('/api/admin/upload', requireAdminAuth, (req, res) => {
  upload.single('file')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message || 'Upload failed.' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided or invalid file format.' });
    }

    const ext = path.extname(req.file.originalname).toLowerCase();
    const cleanBase = path.basename(req.file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .substring(0, 40) || 'asset';
    const filename = `${cleanBase}-${Date.now()}-${Math.round(Math.random() * 1E6)}${ext}`;

    let publicUrl = '';
    try {
      if (isSupabaseConfigured()) {
        const supabase = getSupabaseClient();
        const { error: uploadErr } = await supabase.storage
          .from(SUPABASE_BUCKET)
          .upload(filename, req.file.buffer, {
            contentType: req.file.mimetype,
            upsert: false
          });
        if (uploadErr) {
          return res.status(500).json({ error: `Storage upload failed: ${uploadErr.message}` });
        }
        const { data: pub } = supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(filename);
        publicUrl = pub?.publicUrl || '';
      } else {
        fs.writeFileSync(path.join(UPLOAD_DIR, filename), req.file.buffer);
        publicUrl = `/assets/uploads/${filename}`;
      }
    } catch (storageErr) {
      return res.status(500).json({ error: storageErr.message || 'Upload failed.' });
    }

    const mediaEntry = recordUploadedMedia({
      url: publicUrl,
      filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size
    });

    res.json({
      success: true,
      url: publicUrl,
      filename,
      originalName: req.file.originalname,
      size: req.file.size,
      media: mediaEntry
    });
  });
});

export default app;
