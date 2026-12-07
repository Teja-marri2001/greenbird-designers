'use strict';

const express = require('express');
const router = express.Router();
const productController = require('../../controllers/client/productController');
const { validateSlugParam, validatePaginationQuery } = require('../../validators/catalogueValidator');

// GET /api/products - Filtered & paginated products
router.get('/', validatePaginationQuery, productController.getProducts);

// GET /api/products/featured - Featured designs for homepage (registered before /:slug)
router.get('/featured', productController.getFeaturedProducts);

// GET /api/products/category/:categorySlug - Products by category slug
router.get('/category/:categorySlug', validateSlugParam('categorySlug'), validatePaginationQuery, productController.getProductsByCategory);

// GET /api/products/related/:slug - Related designs for product detail page
router.get('/related/:slug', validateSlugParam('slug'), productController.getRelatedProducts);

// GET /api/products/:slug - Single product by slug
router.get('/:slug', validateSlugParam('slug'), productController.getProductBySlug);

module.exports = router;