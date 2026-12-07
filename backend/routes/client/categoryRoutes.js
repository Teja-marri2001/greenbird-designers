'use strict';

const express = require('express');
const router = express.Router();
const categoryController = require('../../controllers/client/categoryController');
const { validateSlugParam } = require('../../validators/catalogueValidator');

// GET /api/categories - All active categories
router.get('/', categoryController.getCategories);

// GET /api/categories/:slug - Single category by slug
router.get('/:slug', validateSlugParam('slug'), categoryController.getCategoryBySlug);

module.exports = router;
