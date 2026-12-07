'use strict';

const validateLogin = (req, res, next) => {
  const errors = [];
  const body = req.body || {};

  // Email validation
  if (!body.email || typeof body.email !== 'string' || body.email.trim().length === 0) {
    errors.push({ field: 'email', message: 'Email address is required' });
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email.trim())) {
      errors.push({ field: 'email', message: 'Please provide a valid email address' });
    }
  }

  // Password validation
  if (!body.password || typeof body.password !== 'string' || body.password.length === 0) {
    errors.push({ field: 'password', message: 'Password is required' });
  } else if (body.password.length < 8) {
    errors.push({ field: 'password', message: 'Password must be at least 8 characters long' });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors
    });
  }

  // Normalize email to lowercase & trimmed
  req.body.email = body.email.trim().toLowerCase();

  next();
};

module.exports = {
  validateLogin
};
