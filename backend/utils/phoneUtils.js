'use strict';

/**
 * Normalizes phone numbers into a consistent canonical format.
 * - Handles 10-digit Indian numbers (e.g. "9876543210" -> "+919876543210")
 * - Handles numbers with leading 0 or 91 (e.g. "09876543210", "919876543210" -> "+919876543210")
 * - Handles international numbers with country codes (e.g. "+1-202-555-0123" -> "+12025550123")
 * - Strips whitespace, dashes, dots, and parentheses.
 * 
 * @param {string} phone 
 * @returns {string} canonical phone number
 */
function normalizePhone(phone) {
  if (!phone || typeof phone !== 'string') return '';

  const trimmed = phone.trim();
  const startsWithPlus = trimmed.startsWith('+');

  // Strip all non-numeric characters
  const digitsOnly = trimmed.replace(/\D/g, '');

  if (!digitsOnly) return '';

  // If 10 digits and starts with 6, 7, 8, 9 -> standard Indian mobile
  if (digitsOnly.length === 10 && /^[6-9]/.test(digitsOnly)) {
    return `+91${digitsOnly}`;
  }

  // If 11 digits starting with 0 followed by 6-9 -> Indian number with leading 0
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0') && /^[6-9]/.test(digitsOnly.slice(1))) {
    return `+91${digitsOnly.slice(1)}`;
  }

  // If 12 digits starting with 91 followed by 6-9 -> Indian number with 91 prefix
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91') && /^[6-9]/.test(digitsOnly.slice(2))) {
    return `+91${digitsOnly.slice(2)}`;
  }

  // International or already formatted number
  return startsWithPlus ? `+${digitsOnly}` : `+${digitsOnly}`;
}

/**
 * Validates whether a phone number meets reasonable phone format standards (Indian or International).
 * @param {string} phone 
 * @returns {boolean}
 */
function isValidPhone(phone) {
  if (!phone || typeof phone !== 'string') return false;
  const normalized = normalizePhone(phone);
  // Canonical format must be + followed by 7 to 15 digits (ITU-T E.164 standard)
  return /^\+[1-9]\d{6,14}$/.test(normalized);
}

module.exports = {
  normalizePhone,
  isValidPhone
};
