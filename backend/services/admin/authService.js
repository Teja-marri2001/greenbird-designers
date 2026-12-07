'use strict';

const jwt = require('jsonwebtoken');
const { User } = require('../../models');

/**
 * Admin Authentication Service
 * Authenticates user credentials, verifies active status, updates last_login_at, and signs a JWT
 * 
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<{ user: object, token: string }>}
 */
async function login(email, password) {
  const normalizedEmail = (email || '').trim().toLowerCase();

  const user = await User.findOne({
    where: { email: normalizedEmail }
  });

  // Generic invalid credentials message to prevent user enumeration
  if (!user) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  const isMatch = await user.isValidPassword(password);
  if (!isMatch) {
    const error = new Error('Invalid email or password.');
    error.statusCode = 401;
    throw error;
  }

  // Check if account is active
  if (!user.is_active) {
    const error = new Error('Your account has been deactivated. Please contact the administrator.');
    error.statusCode = 403;
    throw error;
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET is not configured on the server.');
  }

  const expiresIn = process.env.JWT_EXPIRES_IN || '7d';

  // Sign token with minimal payload
  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role
    },
    secret,
    { expiresIn }
  );

  // Update last login timestamp asynchronously
  await user.update({ last_login_at: new Date() });

  return {
    user: user.toJSON(),
    token
  };
}

module.exports = {
  login
};
