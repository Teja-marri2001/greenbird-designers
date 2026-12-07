'use strict';

const express = require('express');
const router = express.Router();
const settingsAdminController = require('../../controllers/admin/settingsAdminController');
const { authenticate, authorize } = require('../../middleware/authMiddleware');

router.use(authenticate, authorize('SUPER_ADMIN', 'ADMIN'));

router.get('/', settingsAdminController.getSettings);
router.put('/', settingsAdminController.updateSettings);
router.get('/cms', settingsAdminController.getCmsSections);
router.put('/cms/:section', settingsAdminController.updateCmsSection);

module.exports = router;

