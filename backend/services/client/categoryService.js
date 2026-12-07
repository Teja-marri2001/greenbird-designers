'use strict';
const { Category, Product } = require('../../models');

/**
 * Client Category Service
 * Handles business logic and database queries for Categories.
 */

/**
 * Fetch all active categories ordered by display_order
 */
const getAllActiveCategories = async () => {
  return await Category.findAll({
    where: { is_active: true },
    order: [['display_order', 'ASC'], ['name', 'ASC']],
    attributes: ['id', 'name', 'slug', 'description', 'image_url', 'is_active', 'display_order', 'created_at']
  });
};

/**
 * Fetch category by slug
 */
const getCategoryBySlug = async (slug) => {
  return await Category.findOne({
    where: {
      slug,
      is_active: true
    },
    attributes: ['id', 'name', 'slug', 'description', 'image_url', 'is_active', 'display_order', 'created_at']
  });
};

module.exports = {
  getAllActiveCategories,
  getCategoryBySlug
};
