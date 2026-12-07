'use strict';
const categoryService = require('../../services/client/categoryService');

/**
 * Client Category Controller
 * Handles HTTP requests for Categories
 */

/**
 * GET /api/categories
 * Returns all active categories ordered by display_order
 */
const getCategories = async (req, res, next) => {
  try {
    const categories = await categoryService.getAllActiveCategories();
    res.json({
      success: true,
      message: 'Categories retrieved successfully',
      data: categories
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/categories/:slug
 * Returns a single active category by slug
 */
const getCategoryBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const category = await categoryService.getCategoryBySlug(slug);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: `Category with slug '${slug}' not found`
      });
    }

    res.json({
      success: true,
      message: 'Category details retrieved successfully',
      data: category
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  getCategoryBySlug
};
