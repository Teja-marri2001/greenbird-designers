'use strict';

const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { parseCookies } = require('../utils/cookieUtils');

const ALLOWED_ORIGINS = [
  'http://localhost:3000',
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:3000',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174',
  'https://admin.greenbirddesigners.com',
  'https://greenbirddesigners.com',
  'https://greenbird-admin.onrender.com',
  'https://greenbird-customer.onrender.com'
];

/**
 * Lightweight Origin check for state-changing browser requests (CSRF defense)
 */
const originValidation = (req, res, next) => {
  const method = req.method.toUpperCase();
  // Only check state-changing requests
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
    const origin = req.headers.origin || req.headers.referer;
    // Allow server-to-server or non-browser tooling requests without origin
    if (origin) {
      const isAllowed = ALLOWED_ORIGINS.some(allowed => origin.startsWith(allowed));
      if (!isAllowed) {
        return res.status(403).json({
          success: false,
          message: 'Cross-origin request blocked by security policy.'
        });
      }
    }
  }
  next();
};

/**
 * Middleware to authenticate requests via HttpOnly cookie or Authorization Bearer header
 */
const authenticate = async (req, res, next) => {
  try {
    const cookies = parseCookies(req.headers.cookie);
    req.cookies = cookies;

    let token = null;

    // 1. Primary: HttpOnly cookie
    if (cookies.gb_admin_token) {
      token = cookies.gb_admin_token;
    }
    // 2. Fallback: Authorization Bearer header (for testing/API development)
    else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please log in.'
      });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET is not configured on the server.');
    }

    let decoded;
    try {
      decoded = jwt.verify(token, secret);
    } catch (jwtErr) {
      if (jwtErr.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Your session has expired. Please log in again.'
        });
      }
      return res.status(401).json({
        success: false,
        message: 'Invalid authentication token.'
      });
    }

    // Retrieve active user from database
    const user = await User.findByPk(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User account associated with this session no longer exists.'
      });
    }

    if (!user.is_active) {
      return res.status(403).json({
        success: false,
        message: 'Your account has been deactivated. Please contact the administrator.'
      });
    }

    // Attach sanitized user to request
    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Middleware to authorize specific user roles
 * @param  {...string} allowedRoles - e.g. 'SUPER_ADMIN', 'ADMIN'
 */
const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required.'
      });
    }

    // SUPER_ADMIN has full access to all admin operations
    if (req.user.role === 'SUPER_ADMIN') {
      return next();
    }

    if (allowedRoles.includes(req.user.role)) {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: 'Access denied: insufficient permissions for this operation.'
    });
  };
};

module.exports = {
  authenticate,
  authorize,
  originValidation
};
