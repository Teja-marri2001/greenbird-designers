'use strict';

const express = require('express');
const router = express.Router();
const dashboardController = require('../../controllers/admin/dashboardController');
const { authenticate, authorize } = require('../../middleware/authMiddleware');

/**
 * @route   GET /api/admin/dashboard
 * @desc    Get aggregate metrics and recent business activity for admin console
 * @access  Private (SUPER_ADMIN, ADMIN)
 */
router.get('/', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), dashboardController.getDashboard);

module.exports = router;
