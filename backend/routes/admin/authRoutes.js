'use strict';

const express = require('express');
const router = express.Router();
const authController = require('../../controllers/admin/authController');
const { validateLogin } = require('../../validators/authValidator');
const { authenticate, originValidation } = require('../../middleware/authMiddleware');

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate admin user and set HttpOnly session cookie
 * @access  Public
 */
router.post('/login', originValidation, validateLogin, authController.login);

/**
 * @route   POST /api/auth/logout
 * @desc    Clear authentication session cookie
 * @access  Public / Authenticated
 */
router.post('/logout', originValidation, authController.logout);

/**
 * @route   GET /api/auth/me
 * @desc    Get currently authenticated admin user profile
 * @access  Private (Authenticated)
 */
router.get('/me', authenticate, authController.me);

module.exports = router;
