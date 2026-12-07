'use strict';
const productService = require('../../services/client/productService');
const categoryService = require('../../services/client/categoryService');

/**
 * Client Product Controller
 * Handles HTTP endpoints for Product catalogue
 */

/**
 * GET /api/products
 * Query params: ?page=1&limit=12&category=traditional&gender=women&featured=true&search=lehenga
 */
const getProducts = async (req, res, next) => {
  try {
    const { page, limit, category, gender, featured, search } = req.query;

    const result = await productService.getPublishedProducts({
      page,
      limit,
      category,
      gender,
      featured,
      search
    });

    res.json({
      success: true,
      message: 'Products retrieved successfully',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/products/featured
 * Query params: ?limit=6&gender=women
 * Returns featured designs for homepage showcase, optionally filtered by collection
 */
const getFeaturedProducts = async (req, res, next) => {
  try {
    const { limit = 6, gender } = req.query;
    const items = await productService.getFeaturedProducts(limit, gender);

    res.json({
      success: true,
      message: 'Featured products retrieved successfully',
      data: items
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/products/category/:categorySlug
 * Query params: ?page=1&limit=12&gender=women
 * Returns published products belonging to the specified category or collection
 */
const getProductsByCategory = async (req, res, next) => {
  try {
    const { categorySlug } = req.params;
    const { page, limit, gender } = req.query;

    // Verify category exists first
    const category = await categoryService.getCategoryBySlug(categorySlug);
    if (!category) {
      return res.status(404).json({
        success: false,
        message: `Category '${categorySlug}' not found`
      });
    }

    const result = await productService.getProductsByCategorySlug(categorySlug, {
      page,
      limit,
      gender
    });

    res.json({
      success: true,
      message: `Products for category '${categorySlug}' retrieved successfully`,
      data: {
        category,
        ...result
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/products/:slug
 * Returns detailed product specification by slug
 */
const getProductBySlug = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const product = await productService.getProductBySlug(slug);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with slug '${slug}' not found`
      });
    }

    res.json({
      success: true,
      message: 'Product details retrieved successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/products/related/:slug
 * Returns related designs in same category / collection
 */
const getRelatedProducts = async (req, res, next) => {
  try {
    const { slug } = req.params;
    const product = await productService.getProductBySlug(slug);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product '${slug}' not found`
      });
    }

    const related = await productService.getRelatedProducts(
      slug,
      product.category_id,
      product.gender,
      req.query.limit || 3
    );

    res.json({
      success: true,
      message: 'Related products retrieved successfully',
      data: related
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getFeaturedProducts,
  getProductsByCategory,
  getProductBySlug,
  getRelatedProducts
};
