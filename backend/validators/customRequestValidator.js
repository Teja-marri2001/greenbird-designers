'use strict';

const { isValidPhone } = require('../utils/phoneUtils');

const validateCustomRequest = (req, res, next) => {
  const errors = [];
  const body = req.body || {};

  // 1. Name validation
  if (!body.name || typeof body.name !== 'string' || body.name.trim().length < 2) {
    errors.push({ field: 'name', message: 'Full name is required (minimum 2 characters)' });
  }

  // 2. Phone validation
  if (!body.phone || typeof body.phone !== 'string' || !isValidPhone(body.phone)) {
    errors.push({ field: 'phone', message: 'Please provide a valid 10-digit mobile number or standard international phone' });
  }

  // 3. Email validation (optional but must be valid if provided)
  if (body.email && typeof body.email === 'string' && body.email.trim().length > 0) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email.trim())) {
      errors.push({ field: 'email', message: 'Please provide a valid email address' });
    }
  }

  // 4. Clothing Type validation
  if (!body.clothing_type || typeof body.clothing_type !== 'string' || body.clothing_type.trim().length === 0) {
    errors.push({ field: 'clothing_type', message: 'Clothing / outfit type is required' });
  }

  // 5. Quantity validation
  if (body.quantity !== undefined && body.quantity !== null && body.quantity !== '') {
    const qty = parseInt(body.quantity, 10);
    if (isNaN(qty) || qty < 1 || qty > 100) {
      errors.push({ field: 'quantity', message: 'Quantity must be a valid integer between 1 and 100' });
    }
  }

  // 6. Budget Min / Max validation
  let parsedMin = null;
  let parsedMax = null;

  if (body.budget_min !== undefined && body.budget_min !== null && body.budget_min !== '') {
    parsedMin = parseFloat(body.budget_min);
    if (isNaN(parsedMin) || parsedMin < 0) {
      errors.push({ field: 'budget_min', message: 'Minimum budget must be a positive number' });
    }
  }

  if (body.budget_max !== undefined && body.budget_max !== null && body.budget_max !== '') {
    parsedMax = parseFloat(body.budget_max);
    if (isNaN(parsedMax) || parsedMax < 0) {
      errors.push({ field: 'budget_max', message: 'Maximum budget must be a positive number' });
    }
  }

  if (parsedMin !== null && parsedMax !== null && parsedMin > parsedMax) {
    errors.push({ field: 'budget_max', message: 'Maximum budget cannot be less than minimum budget' });
  }

  // 7. Required Delivery Date validation (optional)
  if (body.required_delivery_date && body.required_delivery_date !== '') {
    const parsedDate = new Date(body.required_delivery_date);
    if (isNaN(parsedDate.getTime())) {
      errors.push({ field: 'required_delivery_date', message: 'Please provide a valid delivery date' });
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (parsedDate < today) {
        errors.push({ field: 'required_delivery_date', message: 'Required delivery date cannot be in the past' });
      }
    }
  }

  // If validation errors exist, return 400 Bad Request
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields',
      errors
    });
  }

  // Strict sanitization: explicitly discard/strip any forbidden internal/admin fields
  delete req.body.status;
  delete req.body.assigned_to;
  delete req.body.estimated_price;
  delete req.body.internal_notes;
  delete req.body.expected_delivery_date;

  next();
};

module.exports = {
  validateCustomRequest
};
