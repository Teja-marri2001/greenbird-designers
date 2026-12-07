'use strict';

/**
 * Catalogue Request Validation Middleware
 */

const validateSlugParam = (paramName = 'slug') => {
  return (req, res, next) => {
    const slug = req.params[paramName];
    if (!slug || typeof slug !== 'string') {
      return res.status(400).json({
        success: false,
        message: `Invalid ${paramName} parameter`
      });
    }

    const cleanSlug = slug.trim().toLowerCase();
    if (!/^[a-z0-9-]+$/.test(cleanSlug)) {
      return res.status(400).json({
        success: false,
        message: `Invalid ${paramName} format. Slug must contain only lowercase letters, numbers, and hyphens.`
      });
    }

    req.params[paramName] = cleanSlug;
    next();
  };
};

const validatePaginationQuery = (req, res, next) => {
  if (req.query.page) {
    const page = parseInt(req.query.page, 10);
    if (isNaN(page) || page < 1) {
      req.query.page = 1;
    }
  }

  if (req.query.limit) {
    const limit = parseInt(req.query.limit, 10);
    if (isNaN(limit) || limit < 1) {
      req.query.limit = 12;
    } else if (limit > 50) {
      req.query.limit = 50;
    }
  }

  if (req.query.gender) {
    const rawGender = String(req.query.gender).trim().toLowerCase();
    const validGenders = ['men', 'women', 'mens', 'womens', 'unisex', 'all'];
    if (!validGenders.includes(rawGender)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid gender filtering value. Allowed values are: men, women, unisex, all.'
      });
    }
    req.query.gender = rawGender;
  }

  next();
};

module.exports = {
  validateSlugParam,
  validatePaginationQuery
};
