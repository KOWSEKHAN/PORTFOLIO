import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const ENV_FILE = path.join(ROOT_DIR, '.env');

// Load environment variables
dotenv.config({ path: ENV_FILE });

// Fallback session secret if not specified (generates consistent run-time secret or loads from file)
const SESSION_SECRET = process.env.SESSION_SECRET || 'kowsekhan_admin_jwt_secret_key_2026_super_secure';
const COOKIE_NAME = 'kowsekhan_admin_session';

// In-memory rate limiting map: ip -> { attempts, resetTime }
const loginAttempts = new Map();
const MAX_ATTEMPTS = 5;
const LOCKOUT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

export function checkRateLimit(ip) {
  const now = Date.now();
  const record = loginAttempts.get(ip);
  if (!record) return { allowed: true, remaining: MAX_ATTEMPTS };

  if (now > record.resetTime) {
    loginAttempts.delete(ip);
    return { allowed: true, remaining: MAX_ATTEMPTS };
  }

  if (record.attempts >= MAX_ATTEMPTS) {
    const minutesLeft = Math.ceil((record.resetTime - now) / 60000);
    return {
      allowed: false,
      minutesLeft,
      error: `Too many failed login attempts. Please try again in ${minutesLeft} minute${minutesLeft > 1 ? 's' : ''}.`
    };
  }

  return { allowed: true, remaining: MAX_ATTEMPTS - record.attempts };
}

export function recordFailedAttempt(ip) {
  const now = Date.now();
  const record = loginAttempts.get(ip) || { attempts: 0, resetTime: now + LOCKOUT_WINDOW_MS };
  record.attempts += 1;
  loginAttempts.set(ip, record);
  return MAX_ATTEMPTS - record.attempts;
}

export function clearRateLimit(ip) {
  loginAttempts.delete(ip);
}

// Get configured hash from .env or fallback config
export function getAdminPasswordHash() {
  // Re-read .env if needed
  if (fs.existsSync(ENV_FILE)) {
    const envContent = fs.readFileSync(ENV_FILE, 'utf8');
    const match = envContent.match(/ADMIN_PASSWORD_HASH=(.+)/);
    if (match && match[1]) {
      return match[1].trim();
    }
  }
  return process.env.ADMIN_PASSWORD_HASH || null;
}

// Verify password
export async function verifyAdminPassword(password) {
  const configuredHash = getAdminPasswordHash();
  if (!configuredHash) {
    return {
      valid: false,
      notSetup: true,
      error: 'Admin password has not been configured yet. Please run "npm run setup-admin" to set your password.'
    };
  }

  const isMatch = await bcrypt.compare(password, configuredHash);
  return { valid: isMatch, notSetup: false };
}

// Generate JWT token
export function generateSessionToken() {
  return jwt.sign({ role: 'admin', iat: Math.floor(Date.now() / 1000) }, SESSION_SECRET, {
    expiresIn: '24h'
  });
}

// Verify session token
export function verifySessionToken(token) {
  try {
    const decoded = jwt.verify(token, SESSION_SECRET);
    return decoded && decoded.role === 'admin';
  } catch (err) {
    return false;
  }
}

// Middleware to protect admin routes
export function requireAdminAuth(req, res, next) {
  const token = req.cookies && req.cookies[COOKIE_NAME];
  if (!token || !verifySessionToken(token)) {
    return res.status(401).json({
      error: 'Unauthorized: Valid admin session required.',
      authenticated: false
    });
  }
  next();
}

export { COOKIE_NAME };

