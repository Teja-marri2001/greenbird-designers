'use strict';

const express = require('express');
const router = express.Router();
const orderAdminController = require('../../controllers/admin/orderAdminController');
const { authenticate, authorize } = require('../../middleware/authMiddleware');

router.use(authenticate, authorize('SUPER_ADMIN', 'ADMIN'));

router.get('/', orderAdminController.getOrders);
router.post('/', orderAdminController.createOrder);
router.get('/:id', orderAdminController.getOrderById);
router.patch('/:id/status', orderAdminController.updateOrderStatus);
router.patch('/:id/tracking', orderAdminController.updateTracking);

module.exports = router;

