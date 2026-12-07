'use strict';

/**
 * Lightweight cookie parser to extract cookie key-value pairs from request headers
 * @param {string} cookieHeader 
 * @returns {object}
 */
function parseCookies(cookieHeader) {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return cookies;

  const pairs = cookieHeader.split(';');
  for (const pair of pairs) {
    const idx = pair.indexOf('=');
    if (idx < 0) continue;
    const key = pair.substring(0, idx).trim();
    const val = pair.substring(idx + 1).trim();
    if (key) {
      try {
        cookies[key] = decodeURIComponent(val);
      } catch (e) {
        cookies[key] = val;
      }
    }
  }
  return cookies;
}

/**
 * Parses a duration string (e.g. '7d', '24h', '3600s', '60m') to milliseconds
 * @param {string} duration 
 * @returns {number} milliseconds
 */
function parseDurationToMs(duration = '7d') {
  if (typeof duration === 'number') return duration;
  if (!duration) return 7 * 24 * 60 * 60 * 1000;

  const match = duration.match(/^(\d+)([smhd])$/);
  if (!match) return 7 * 24 * 60 * 60 * 1000;

  const count = parseInt(match[1], 10);
  const unit = match[2];

  switch (unit) {
    case 's': return count * 1000;
    case 'm': return count * 60 * 1000;
    case 'h': return count * 60 * 60 * 1000;
    case 'd': return count * 24 * 60 * 60 * 1000;
    default: return 7 * 24 * 60 * 60 * 1000;
  }
}

/**
 * Generates secure cookie options for the admin authentication token
 * @returns {object}
 */
function getAuthCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  const maxAge = parseDurationToMs(process.env.JWT_EXPIRES_IN || '7d');

  return {
    httpOnly: true,
    secure: isProd,
    sameSite: 'lax',
    path: '/',
    maxAge
  };
}

module.exports = {
  parseCookies,
  parseDurationToMs,
  getAuthCookieOptions
};
