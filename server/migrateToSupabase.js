import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getSupabaseClient,
  isSupabaseConfigured,
  SUPABASE_BUCKET,
  PORTFOLIO_ROW_ID
} from './supabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const LOCAL_DB_FILE = path.join(ROOT_DIR, 'data', 'portfolio-db.json');
const LOCAL_UPLOAD_DIR = path.join(ROOT_DIR, 'public', 'assets', 'uploads');

function guessMime(filename) {
  const ext = path.extname(filename).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.jpg' || ext === '.jpeg') return 'image/jpeg';
  if (ext === '.webp') return 'image/webp';
  if (ext === '.svg') return 'image/svg+xml';
  if (ext === '.gif') return 'image/gif';
  if (ext === '.pdf') return 'application/pdf';
  return 'application/octet-stream';
}

function replaceUploadUrls(value, urlMap) {
  if (typeof value === 'string') {
    return urlMap.get(value) || value;
  }
  if (Array.isArray(value)) {
    return value.map(item => replaceUploadUrls(item, urlMap));
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = replaceUploadUrls(v, urlMap);
    }
    return out;
  }
  return value;
}

async function migrate() {
  if (!isSupabaseConfigured()) {
    console.error('Error: SUPABASE_URL and SUPABASE_SECRET_KEY must be set in .env before running migration.');
    process.exit(1);
  }

  if (!fs.existsSync(LOCAL_DB_FILE)) {
    console.error(`Error: Local database not found at ${LOCAL_DB_FILE}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(LOCAL_DB_FILE, 'utf8');
  const localDb = JSON.parse(raw);

  const requiredKeys = ['projects', 'skills', 'journey', 'certifications'];
  for (const key of requiredKeys) {
    if (!Array.isArray(localDb[key])) {
      throw new Error(`Invalid local database: expected array for "${key}"`);
    }
  }

  const supabase = getSupabaseClient();

  // 1. Check if portfolio record already exists (idempotent: never overwrite)
  const { data: existingRow, error: selectErr } = await supabase
    .from('portfolio_data')
    .select('id, data')
    .eq('id', PORTFOLIO_ROW_ID)
    .maybeSingle();

  if (selectErr) {
    throw new Error(`Supabase query failed: ${selectErr.message}`);
  }

  if (existingRow) {
    console.log('Supabase portfolio_data record already exists. Skipping insert to preserve production data.');
    return;
  }

  // 2. Migrate any existing local uploads to Supabase Storage
  const urlMap = new Map();
  if (fs.existsSync(LOCAL_UPLOAD_DIR)) {
    const files = fs.readdirSync(LOCAL_UPLOAD_DIR).filter(f => {
      const full = path.join(LOCAL_UPLOAD_DIR, f);
      return fs.statSync(full).isFile();
    });

    for (const filename of files) {
      const fullPath = path.join(LOCAL_UPLOAD_DIR, filename);
      const buffer = fs.readFileSync(fullPath);
      const { error: uploadErr } = await supabase.storage
        .from(SUPABASE_BUCKET)
        .upload(filename, buffer, {
          contentType: guessMime(filename),
          upsert: false
        });

      if (uploadErr && !uploadErr.message.toLowerCase().includes('already exists')) {
        throw new Error(`Failed to upload "${filename}": ${uploadErr.message}`);
      }

      const { data: pub } = supabase.storage.from(SUPABASE_BUCKET).getPublicUrl(filename);
      if (pub?.publicUrl) {
        urlMap.set(`/assets/uploads/${filename}`, pub.publicUrl);
        console.log(`Migrated upload: ${filename} -> ${pub.publicUrl}`);
      }
    }
  }

  const migratedDb = urlMap.size > 0 ? replaceUploadUrls(localDb, urlMap) : localDb;

  // 3. Insert into portfolio_data
  const now = new Date().toISOString();
  const { error: insertErr } = await supabase
    .from('portfolio_data')
    .insert({
      id: PORTFOLIO_ROW_ID,
      data: migratedDb,
      created_at: now,
      updated_at: now
    });

  if (insertErr) {
    throw new Error(`Failed to insert portfolio_data: ${insertErr.message}`);
  }

  // 4. Verify read-back
  const { data: verified, error: verifyErr } = await supabase
    .from('portfolio_data')
    .select('data')
    .eq('id', PORTFOLIO_ROW_ID)
    .single();

  if (verifyErr || !verified?.data) {
    throw new Error(`Verification read-back failed: ${verifyErr?.message || 'empty data'}`);
  }

  console.log('Migration verified successfully:', {
    projects: verified.data.projects?.length,
    skills: verified.data.skills?.length,
    journey: verified.data.journey?.length,
    certifications: verified.data.certifications?.length,
    feed: verified.data.homeFeed?.length,
    migratedUploads: urlMap.size
  });
}

migrate().catch((err) => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
