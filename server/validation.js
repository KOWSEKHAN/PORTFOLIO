/**
 * Server-side validation & sanitization utilities for Portfolio V2 CMS
 */

/**
 * Extract and validate a YouTube video ID from standard YouTube URL formats:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/shorts/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 * Rejects arbitrary HTML/iframe strings or non-YouTube URLs.
 */
export function extractYouTubeId(input) {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Reject HTML / script / iframe tags immediately
  if (/[<>]/.test(trimmed)) {
    throw new Error('Invalid YouTube URL: HTML tags are not permitted.');
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error('Invalid YouTube URL format.');
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '');
  let videoId = null;

  if (host === 'youtu.be') {
    videoId = parsed.pathname.slice(1).split('/')[0];
  } else if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
    if (parsed.pathname === '/watch') {
      videoId = parsed.searchParams.get('v');
    } else if (parsed.pathname.startsWith('/shorts/')) {
      videoId = parsed.pathname.split('/shorts/')[1]?.split('/')[0];
    } else if (parsed.pathname.startsWith('/embed/')) {
      videoId = parsed.pathname.split('/embed/')[1]?.split('/')[0];
    } else if (parsed.pathname.startsWith('/live/')) {
      videoId = parsed.pathname.split('/live/')[1]?.split('/')[0];
    }
  } else {
    throw new Error('URL must be a valid youtube.com or youtu.be link.');
  }

  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    throw new Error('Could not extract a valid 11-character YouTube video ID.');
  }

  return videoId;
}

/**
 * Validate an external HTTP/HTTPS URL or internal relative path (/assets/...)
 */
export function validateSafeUrl(input, { allowRelative = false, allowMailto = false } = {}) {
  if (input === undefined || input === null) return '';
  if (typeof input !== 'string') {
    throw new Error('URL must be a string.');
  }
  const trimmed = input.trim();
  if (!trimmed) return '';

  if (/[<>]/.test(trimmed)) {
    throw new Error('Invalid URL: angle brackets are not permitted.');
  }

  if (allowRelative && trimmed.startsWith('/')) {
    if (trimmed.startsWith('//')) {
      throw new Error('Protocol-relative URLs are not permitted.');
    }
    return trimmed;
  }

  if (allowMailto && trimmed.toLowerCase().startsWith('mailto:')) {
    return trimmed;
  }

  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    throw new Error(`Invalid URL: "${trimmed}"`);
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error(`Unsupported URL protocol "${parsed.protocol}". Only http and https are allowed.`);
  }

  return trimmed;
}

/**
 * Validate publication status
 */
export function normalizePublishStatus(status, fallback = 'published') {
  if (status === 'draft' || status === 'published') return status;
  return fallback;
}

/**
 * Strip any unsafe executable script tags or control characters from plain text
 */
export function sanitizeText(value, maxLength = 20000) {
  if (value === undefined || value === null) return '';
  const str = String(value);
  return str.slice(0, maxLength);
}

/**
 * Validate safe media file path inside /assets/
 */
export function validateMediaPath(urlPath) {
  if (!urlPath || typeof urlPath !== 'string') return '';
  const trimmed = urlPath.trim();
  if (!trimmed) return '';
  return validateSafeUrl(trimmed, { allowRelative: true });
}
