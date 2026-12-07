'use strict';

const express = require('express');
const router = express.Router();
const productAdminController = require('../../controllers/admin/productAdminController');
const { authenticate, authorize } = require('../../middleware/authMiddleware');
const { productImageUpload } = require('../../middleware/uploadMiddleware');

// All routes require SUPER_ADMIN or ADMIN authentication
router.use(authenticate, authorize('SUPER_ADMIN', 'ADMIN'));

// Image upload endpoint
router.post('/upload-image', productImageUpload, productAdminController.uploadProductImage);

// Category management endpoints (place before /:id parameter)
router.get('/categories', productAdminController.getCategories);
router.post('/categories', productAdminController.createCategory);
router.put('/categories/:id', productAdminController.updateCategory);
router.delete('/categories/:id', productAdminController.deleteCategory);

// Product CRUD & status endpoints
router.get('/', productAdminController.getProducts);
router.post('/', productAdminController.createProduct);
router.get('/:id', productAdminController.getProductById);
router.put('/:id', productAdminController.updateProduct);
router.delete('/:id', productAdminController.deleteProduct);

// Toggle flags
router.patch('/:id/toggle-publish', productAdminController.togglePublish);
router.patch('/:id/toggle-featured', productAdminController.toggleFeatured);

module.exports = router;

