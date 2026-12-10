import path from 'path';
import express from 'express';
import { fileURLToPath } from 'url';
import app from './app.js';
import { UPLOAD_DIR } from './db.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

// Serve uploaded assets first so live CMS uploads work in production without rebuilding dist/
app.use('/assets/uploads', express.static(UPLOAD_DIR));

// Serve static frontend build in production
app.use(express.static(DIST_DIR));

// SPA fallback (Express 5 compatible)
app.use((req, res, next) => {
  if (req.method !== 'GET' || req.path.startsWith('/api')) {
    return next();
  }
  res.sendFile(path.join(DIST_DIR, 'index.html'));
});

const PORT = process.env.PORT || 5173;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
  console.log(`\n==================================================`);
  console.log(`🚀 Kowsekhan Portfolio & CMS Server is running!`);
  console.log(`📡 URL: http://${HOST}:${PORT}/`);
  console.log(`🔒 Admin CMS: Access via footer credentials`);
  console.log(`==================================================\n`);
});

