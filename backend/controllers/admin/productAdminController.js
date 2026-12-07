'use strict';

const { Op } = require('sequelize');
const { Product, Category, ProductImage, sequelize } = require('../../models');

/**
 * Generate a URL-safe slug from product name
 */
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

/**
 * GET /api/admin/products
 * List products with filtering, search, and pagination
 */
const getProducts = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      gender,
      category_id,
      is_published,
      is_featured,
      search,
      sort_by = 'created_at',
      sort_order = 'DESC'
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const offset = (pageNum - 1) * limitNum;

    const where = {};

    if (gender && ['men', 'women', 'unisex'].includes(gender.toLowerCase())) {
      where.gender = gender.toLowerCase();
    }

    if (category_id) {
      where.category_id = parseInt(category_id, 10);
    }

    if (is_published !== undefined && is_published !== '') {
      where.is_published = is_published === 'true' || is_published === true || is_published === '1';
    }

    if (is_featured !== undefined && is_featured !== '') {
      where.is_featured = is_featured === 'true' || is_featured === true || is_featured === '1';
    }

    if (search && search.trim() !== '') {
      const term = `%${search.trim()}%`;
      where[Op.or] = [
        { name: { [Op.like]: term } },
        { short_description: { [Op.like]: term } },
        { fabric: { [Op.like]: term } }
      ];
    }

    const validSortFields = ['id', 'name', 'starting_price', 'created_at', 'is_featured', 'is_published'];
    const orderField = validSortFields.includes(sort_by) ? sort_by : 'created_at';
    const orderDirection = sort_order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC';

    const { count, rows } = await Product.findAndCountAll({
      where,
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: ProductImage,
          as: 'images',
          attributes: ['id', 'image_url', 'alt_text', 'display_order']
        }
      ],
      order: [
        [orderField, orderDirection],
        [{ model: ProductImage, as: 'images' }, 'display_order', 'ASC']
      ],
      limit: limitNum,
      offset,
      distinct: true
    });

    // Run summary counts in parallel for quick admin filter tabs
    const [totalMen, totalWomen, totalPublished, totalFeatured] = await Promise.all([
      Product.count({ where: { gender: 'men' } }),
      Product.count({ where: { gender: 'women' } }),
      Product.count({ where: { is_published: true } }),
      Product.count({ where: { is_featured: true } })
    ]);

    res.json({
      success: true,
      message: 'Products retrieved successfully',
      data: {
        items: rows,
        products: rows,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total: count,
          totalPages: Math.ceil(count / limitNum)
        },
        counts: {
          total: count,
          men: totalMen,
          women: totalWomen,
          published: totalPublished,
          featured: totalFeatured
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/products/:id
 * Retrieve single product details
 */
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id, {
      include: [
        {
          model: Category,
          as: 'category',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: ProductImage,
          as: 'images',
          attributes: ['id', 'image_url', 'alt_text', 'display_order']
        }
      ]
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${id} not found.`
      });
    }

    res.json({
      success: true,
      message: 'Product retrieved successfully',
      data: product
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/admin/products
 * Create a new product with collection assignment (Men's / Women's)
 */
const createProduct = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  try {
    const {
      name,
      title,
      category_id,
      gender,
      short_description,
      description,
      fabric,
      colors,
      customization_options,
      starting_price,
      price,
      estimated_stitching_days,
      stitching_time,
      is_available = true,
      is_featured = false,
      is_published = true,
      images = []
    } = req.body;

    const resolvedName = (name || title || '').trim();
    if (!resolvedName) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Product name is required.'
      });
    }

    if (!gender || !['men', 'women', 'unisex'].includes(gender.toLowerCase())) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Collection assignment is required. Must be "men" or "women".'
      });
    }

    if (!category_id) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Category selection is required.'
      });
    }

    // Verify category exists
    const categoryExists = await Category.findByPk(category_id, { transaction });
    if (!categoryExists) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: `Category with ID ${category_id} does not exist.`
      });
    }

    // Generate unique slug
    let baseSlug = generateSlug(resolvedName);
    let uniqueSlug = baseSlug;
    let counter = 1;
    while (await Product.findOne({ where: { slug: uniqueSlug }, transaction })) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const resolvedPrice = starting_price !== undefined && starting_price !== '' ? parseFloat(starting_price) : (price !== undefined && price !== '' ? parseFloat(price) : null);
    const resolvedDays = estimated_stitching_days ? parseInt(estimated_stitching_days, 10) : (stitching_time ? parseInt(stitching_time, 10) : 15);

    const product = await Product.create({
      name: resolvedName,
      slug: uniqueSlug,
      category_id: parseInt(category_id, 10),
      gender: gender.toLowerCase(),
      short_description: short_description || null,
      description: description || null,
      fabric: fabric || null,
      colors: colors || [],
      customization_options: customization_options || [],
      starting_price: resolvedPrice,
      estimated_stitching_days: resolvedDays,
      is_available: is_available === true || is_available === 'true' || is_available === 1,
      is_featured: is_featured === true || is_featured === 'true' || is_featured === 1,
      is_published: is_published === true || is_published === 'true' || is_published === 1
    }, { transaction });

    // Handle initial images if supplied
    if (Array.isArray(images) && images.length > 0) {
      const imageRecords = images.map((img, idx) => ({
        product_id: product.id,
        image_url: typeof img === 'string' ? img : img.image_url,
        alt_text: (typeof img === 'object' && img.alt_text) || `${product.name} - View ${idx + 1}`,
        display_order: (typeof img === 'object' && img.display_order) || (idx + 1)
      }));
      await ProductImage.bulkCreate(imageRecords, { transaction });
    }

    await transaction.commit();

    const created = await Product.findByPk(product.id, {
      include: [
        { model: Category, as: 'category' },
        { model: ProductImage, as: 'images' }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Product created successfully and assigned to collection.',
      data: created
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

/**
 * PUT /api/admin/products/:id
 * Update an existing product, collection, category, or specifications
 */
const updateProduct = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id, { transaction });

    if (!product) {
      await transaction.rollback();
      return res.status(404).json({
        success: false,
        message: `Product with ID ${id} not found.`
      });
    }

    const {
      name,
      title,
      category_id,
      gender,
      short_description,
      description,
      fabric,
      colors,
      customization_options,
      starting_price,
      price,
      estimated_stitching_days,
      stitching_time,
      is_available,
      is_featured,
      is_published,
      images
    } = req.body;

    const updates = {};

    const resolvedName = (name || title || '').trim();
    if (resolvedName) {
      updates.name = resolvedName;
    }

    if (gender !== undefined) {
      if (!['men', 'women', 'unisex'].includes(gender.toLowerCase())) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          message: 'Invalid collection. Must be "men", "women", or "unisex".'
        });
      }
      updates.gender = gender.toLowerCase();
    }

    if (category_id !== undefined) {
      const categoryExists = await Category.findByPk(category_id, { transaction });
      if (!categoryExists) {
        await transaction.rollback();
        return res.status(400).json({
          success: false,
          message: `Category ID ${category_id} does not exist.`
        });
      }
      updates.category_id = parseInt(category_id, 10);
    }

    if (short_description !== undefined) updates.short_description = short_description;
    if (description !== undefined) updates.description = description;
    if (fabric !== undefined) updates.fabric = fabric;
    if (colors !== undefined) updates.colors = colors;
    if (customization_options !== undefined) updates.customization_options = customization_options;
    
    const priceVal = starting_price !== undefined ? starting_price : price;
    if (priceVal !== undefined && priceVal !== '') updates.starting_price = parseFloat(priceVal);

    const daysVal = estimated_stitching_days !== undefined ? estimated_stitching_days : stitching_time;
    if (daysVal !== undefined && daysVal !== '') updates.estimated_stitching_days = parseInt(daysVal, 10);

    if (is_available !== undefined) updates.is_available = is_available === true || is_available === 'true' || is_available === 1;
    if (is_featured !== undefined) updates.is_featured = is_featured === true || is_featured === 'true' || is_featured === 1;
    if (is_published !== undefined) updates.is_published = is_published === true || is_published === 'true' || is_published === 1;

    await product.update(updates, { transaction });

    // Replace images if an array was explicitly passed
    if (Array.isArray(images)) {
      await ProductImage.destroy({ where: { product_id: product.id }, transaction });
      if (images.length > 0) {
        const imageRecords = images.map((img, idx) => ({
          product_id: product.id,
          image_url: typeof img === 'string' ? img : img.image_url,
          alt_text: (typeof img === 'object' && img.alt_text) || `${product.name} - View ${idx + 1}`,
          display_order: (typeof img === 'object' && img.display_order) || (idx + 1)
        }));
        await ProductImage.bulkCreate(imageRecords, { transaction });
      }
    }

    await transaction.commit();

    const updated = await Product.findByPk(product.id, {
      include: [
        { model: Category, as: 'category' },
        { model: ProductImage, as: 'images' }
      ]
    });

    res.json({
      success: true,
      message: 'Product updated successfully.',
      data: updated
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

/**
 * DELETE /api/admin/products/:id
 * Safe soft delete (preserves data records and referential integrity)
 */
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${id} not found.`
      });
    }

    await product.destroy(); // Soft delete via paranoid deleted_at

    res.json({
      success: true,
      message: `Product '${product.name}' has been safely archived.`
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/admin/products/:id/publish
 * Fast toggle of publication status
 */
const togglePublish = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${id} not found.`
      });
    }

    await product.update({ is_published: !product.is_published });

    res.json({
      success: true,
      message: `Product '${product.name}' is now ${product.is_published ? 'published' : 'unpublished'}.`,
      data: { id: product.id, is_published: product.is_published }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/admin/products/:id/featured
 * Fast toggle of featured homepage showcase status
 */
const toggleFeatured = async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: `Product with ID ${id} not found.`
      });
    }

    await product.update({ is_featured: !product.is_featured });

    res.json({
      success: true,
      message: `Product '${product.name}' is now ${product.is_featured ? 'featured' : 'unfeatured'}.`,
      data: { id: product.id, is_featured: product.is_featured }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/categories
 * List all categories with product count
 */
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.findAll({
      order: [['display_order', 'ASC'], ['name', 'ASC']],
      include: [
        {
          model: Product,
          as: 'products',
          attributes: ['id', 'gender', 'is_published']
        }
      ]
    });

    const categoriesWithStats = categories.map(c => {
      const prods = c.products || [];
      return {
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description,
        image_url: c.image_url,
        is_active: c.is_active,
        display_order: c.display_order,
        totalProducts: prods.length,
        menProducts: prods.filter(p => p.gender === 'men').length,
        womenProducts: prods.filter(p => p.gender === 'women').length,
        publishedProducts: prods.filter(p => p.is_published).length
      };
    });

    res.json({
      success: true,
      message: 'Categories retrieved successfully',
      data: categoriesWithStats
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/admin/categories
 * Create a new category
 */
const createCategory = async (req, res, next) => {
  try {
    const { name, description, image_url, display_order = 0, is_active = true } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Category name is required.'
      });
    }

    const baseSlug = generateSlug(name);
    let uniqueSlug = baseSlug;
    let counter = 1;
    while (await Category.findOne({ where: { slug: uniqueSlug } })) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const category = await Category.create({
      name: name.trim(),
      slug: uniqueSlug,
      description: description || null,
      image_url: image_url || null,
      display_order: parseInt(display_order, 10) || 0,
      is_active: is_active === true || is_active === 'true' || is_active === 1
    });

    res.status(201).json({
      success: true,
      message: 'Category created successfully.',
      data: category
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/admin/categories/:id
 * Update an existing category
 */
const updateCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: `Category with ID ${id} not found.`
      });
    }

    const { name, description, image_url, display_order, is_active } = req.body;

    const updates = {};
    if (name && name.trim()) updates.name = name.trim();
    if (description !== undefined) updates.description = description;
    if (image_url !== undefined) updates.image_url = image_url;
    if (display_order !== undefined) updates.display_order = parseInt(display_order, 10);
    if (is_active !== undefined) updates.is_active = is_active === true || is_active === 'true' || is_active === 1;

    await category.update(updates);

    res.json({
      success: true,
      message: 'Category updated successfully.',
      data: category
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/admin/categories/:id
 * Safe delete category only if it contains no products
 */
const deleteCategory = async (req, res, next) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);

    if (!category) {
      return res.status(404).json({
        success: false,
        message: `Category with ID ${id} not found.`
      });
    }

    const productCount = await Product.count({ where: { category_id: id } });
    if (productCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete category '${category.name}' because it contains ${productCount} assigned products. Reassign or delete those products first.`
      });
    }

    await category.destroy();

    res.json({
      success: true,
      message: `Category '${category.name}' deleted successfully.`
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/admin/products/upload-image
 * Uploads high-res product photo to /uploads/products and returns public URL
 */
const uploadProductImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image file uploaded.'
      });
    }

    const host = req.get('host') || 'localhost:5000';
    const protocol = req.protocol || 'http';
    const imageUrl = `${protocol}://${host}/uploads/products/${req.file.filename}`;

    res.json({
      success: true,
      message: 'Product image uploaded successfully.',
      data: {
        filename: req.file.filename,
        image_url: imageUrl,
        size: req.file.size
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  togglePublish,
  toggleFeatured,
  uploadProductImage,
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
};

