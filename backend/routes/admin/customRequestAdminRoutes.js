'use strict';

const express = require('express');
const router = express.Router();
const customRequestAdminController = require('../../controllers/admin/customRequestAdminController');
const { authenticate, authorize } = require('../../middleware/authMiddleware');

router.use(authenticate, authorize('SUPER_ADMIN', 'ADMIN'));

router.get('/', customRequestAdminController.getCustomRequests);
router.get('/:id', customRequestAdminController.getCustomRequestById);
router.patch('/:id/status', customRequestAdminController.updateRequestStatus);
router.post('/:id/notes', customRequestAdminController.addInternalNote);

module.exports = router;

