'use strict';

const express = require('express');
const router = express.Router();

// System / Health Routes
const healthRoutes = require('./healthRoutes');

// Client (Public) Subroutes
const categoryRoutes = require('./client/categoryRoutes');
const productRoutes = require('./client/productRoutes');
const customRequestRoutes = require('./client/customRequestRoutes');
const cmsRoutes = require('./client/cmsRoutes');

// Admin Subroutes
const authRoutes = require('./admin/authRoutes');
const dashboardRoutes = require('./admin/dashboardRoutes');
const productAdminRoutes = require('./admin/productAdminRoutes');
const customRequestAdminRoutes = require('./admin/customRequestAdminRoutes');
const orderAdminRoutes = require('./admin/orderAdminRoutes');
const settingsAdminRoutes = require('./admin/settingsAdminRoutes');

// Root API information
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to GreenBird Designers REST API',
    data: {
      version: '1.0.0',
      tagline: 'You Imagine It. We Stitch It.',
      documentation: '/api/health'
    }
  });
});

// Mount modular subroutes - preserving identical public URLs
router.use('/health', healthRoutes);
router.use('/categories', categoryRoutes);
router.use('/products', productRoutes);
router.use('/custom-requests', customRequestRoutes);
router.use('/cms', cmsRoutes);
router.use('/auth', authRoutes);

// Admin Console Modules
router.use('/admin/dashboard', dashboardRoutes);
router.use('/admin/products', productAdminRoutes);
router.use('/admin/custom-requests', customRequestAdminRoutes);
router.use('/admin/orders', orderAdminRoutes);
router.use('/admin/settings', settingsAdminRoutes);

module.exports = router;
