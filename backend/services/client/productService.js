'use strict';
const { Op } = require('sequelize');
const { Product, Category, ProductImage } = require('../../models');

/**
 * Client Product Service
 * Handles queries, filtering, pagination, and associations for Products.
 */

const defaultImageInclude = {
  model: ProductImage,
  as: 'images',
  attributes: ['id', 'image_url', 'alt_text', 'display_order']
};

const defaultCategoryInclude = {
  model: Category,
  as: 'category',
  attributes: ['id', 'name', 'slug', 'description', 'image_url']
};

/**
 * Normalizes input gender values to canonical 'men', 'women', 'unisex', or null
 */
const normalizeGender = (val) => {
  if (!val) return null;
  const clean = String(val).trim().toLowerCase();
  if (clean === 'men' || clean === 'mens' || clean === 'male') return 'men';
  if (clean === 'women' || clean === 'womens' || clean === 'female') return 'women';
  if (clean === 'unisex') return 'unisex';
  return null;
};

/**
 * Builds safe Sequelize condition for gender / collection isolation
 */
const buildGenderCondition = (targetGender) => {
  if (targetGender === 'men') {
    return {
      [Op.and]: [
        {
          [Op.or]: [
            { gender: 'men' },
            { gender: 'unisex' },
            {
              [Op.and]: [
                { gender: null },
                { category_id: 2 } // Category: Men's
              ]
            }
          ]
        },
        {
          gender: { [Op.ne]: 'women' }
        }
      ]
    };
  }

  if (targetGender === 'women') {
    return {
      [Op.and]: [
        {
          [Op.or]: [
            { gender: 'women' },
            { gender: 'unisex' },
            {
              [Op.and]: [
                { gender: null },
                { category_id: 1 } // Category: Women's
              ]
            }
          ]
        },
        {
          gender: { [Op.ne]: 'men' }
        }
      ]
    };
  }

  return null;
};

/**
 * Fetch published products with optional filters, collection separation, and pagination
 */
const getPublishedProducts = async ({
  page = 1,
  limit = 12,
  category = null,
  gender = null,
  featured = null,
  search = null
} = {}) => {
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 12));
  const offset = (pageNum - 1) * limitNum;

  const whereConditions = [
    { is_published: true }
  ];

  // Resolve target gender: explicit query param or category slug shortcut
  let targetGender = normalizeGender(gender);
  let targetCategorySlug = category && category !== 'all' ? category.trim().toLowerCase() : null;

  if (!targetGender) {
    if (targetCategorySlug === 'mens') {
      targetGender = 'men';
      targetCategorySlug = null; // Filtered by collection instead of category table join
    } else if (targetCategorySlug === 'womens') {
      targetGender = 'women';
      targetCategorySlug = null; // Filtered by collection instead of category table join
    }
  }

  // Apply strict collection separation if gender target is resolved
  if (targetGender) {
    const genderCondition = buildGenderCondition(targetGender);
    if (genderCondition) {
      whereConditions.push(genderCondition);
    }
  }

  // Featured flag filter
  if (featured !== null && featured !== undefined && featured !== '') {
    whereConditions.push({
      is_featured: featured === true || featured === 'true' || featured === '1'
    });
  }

  // Search keyword filter across title, descriptions, and fabric
  if (search && search.trim() !== '') {
    const searchTerm = `%${search.trim()}%`;
    whereConditions.push({
      [Op.or]: [
        { name: { [Op.like]: searchTerm } },
        { short_description: { [Op.like]: searchTerm } },
        { description: { [Op.like]: searchTerm } },
        { fabric: { [Op.like]: searchTerm } }
      ]
    });
  }

  // Category filter
  const categoryInclude = {
    ...defaultCategoryInclude,
    required: false
  };

  if (targetCategorySlug) {
    categoryInclude.where = { slug: targetCategorySlug };
    categoryInclude.required = true;
  }

  const { count, rows } = await Product.findAndCountAll({
    where: { [Op.and]: whereConditions },
    include: [
      categoryInclude,
      defaultImageInclude
    ],
    order: [
      ['is_featured', 'DESC'],
      ['created_at', 'DESC'],
      [{ model: ProductImage, as: 'images' }, 'display_order', 'ASC']
    ],
    limit: limitNum,
    offset,
    distinct: true
  });

  return {
    items: rows,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total: count,
      totalPages: Math.ceil(count / limitNum)
    }
  };
};

/**
 * Fetch featured products for homepage / showcases, with optional collection filtering
 */
const getFeaturedProducts = async (limit = 6, gender = null) => {
  const limitNum = Math.min(20, Math.max(1, parseInt(limit, 10) || 6));
  const whereConditions = [
    { is_published: true },
    { is_featured: true }
  ];

  const targetGender = normalizeGender(gender);
  if (targetGender) {
    const genderCondition = buildGenderCondition(targetGender);
    if (genderCondition) {
      whereConditions.push(genderCondition);
    }
  }

  return await Product.findAll({
    where: { [Op.and]: whereConditions },
    include: [
      defaultCategoryInclude,
      defaultImageInclude
    ],
    order: [
      ['created_at', 'DESC'],
      [{ model: ProductImage, as: 'images' }, 'display_order', 'ASC']
    ],
    limit: limitNum
  });
};

/**
 * Fetch products by Category slug, supporting collection separation
 */
const getProductsByCategorySlug = async (categorySlug, { page = 1, limit = 12, gender = null } = {}) => {
  return await getPublishedProducts({
    page,
    limit,
    category: categorySlug,
    gender
  });
};

/**
 * Fetch single product by its unique slug
 */
const getProductBySlug = async (slug) => {
  return await Product.findOne({
    where: {
      slug,
      is_published: true
    },
    include: [
      defaultCategoryInclude,
      defaultImageInclude
    ],
    order: [
      [{ model: ProductImage, as: 'images' }, 'display_order', 'ASC']
    ]
  });
};

/**
 * Fetch related products (same category / collection, excluding current product)
 */
const getRelatedProducts = async (currentSlug, categoryId, gender = null, limit = 3) => {
  const whereConditions = [
    { is_published: true },
    { slug: { [Op.ne]: currentSlug } }
  ];

  if (categoryId) {
    whereConditions.push({ category_id: categoryId });
  }

  const targetGender = normalizeGender(gender);
  if (targetGender) {
    const genderCondition = buildGenderCondition(targetGender);
    if (genderCondition) {
      whereConditions.push(genderCondition);
    }
  }

  return await Product.findAll({
    where: { [Op.and]: whereConditions },
    include: [
      defaultCategoryInclude,
      defaultImageInclude
    ],
    order: [
      ['created_at', 'DESC'],
      [{ model: ProductImage, as: 'images' }, 'display_order', 'ASC']
    ],
    limit: Math.min(10, parseInt(limit, 10) || 3)
  });
};

module.exports = {
  normalizeGender,
  buildGenderCondition,
  getPublishedProducts,
  getFeaturedProducts,
  getProductsByCategorySlug,
  getProductBySlug,
  getRelatedProducts
};
