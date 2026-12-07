'use strict';

const { Customer, CustomRequest, CustomRequestImage, Product, sequelize } = require('../../models');
const { normalizePhone } = require('../../utils/phoneUtils');
const { cleanupUploadedFiles } = require('../../middleware/uploadMiddleware');
const path = require('path');

/**
 * Generates a collision-safe, readable reference number for custom requests.
 * Format: GBD-YYYY-XXXXXX (e.g. GBD-2026-000001)
 * 
 * @param {object} transaction 
 * @returns {Promise<string>}
 */
async function generateReferenceNumber(transaction) {
  const currentYear = new Date().getFullYear();
  const prefix = `GBD-${currentYear}-`;

  // Count existing requests for current year to determine baseline sequence
  const count = await CustomRequest.count({
    where: sequelize.where(
      sequelize.fn('YEAR', sequelize.col('created_at')),
      currentYear
    ),
    transaction
  });

  let seq = count + 1;
  let referenceNumber = `${prefix}${String(seq).padStart(6, '0')}`;

  // Collision check loop ensuring uniqueness
  let exists = await CustomRequest.findOne({
    where: { reference_number: referenceNumber },
    transaction
  });

  while (exists) {
    seq += 1;
    referenceNumber = `${prefix}${String(seq).padStart(6, '0')}`;
    exists = await CustomRequest.findOne({
      where: { reference_number: referenceNumber },
      transaction
    });
  }

  return referenceNumber;
}

/**
 * Creates or updates customer profile and registers a new custom design request.
 * Runs atomically inside a Sequelize transaction.
 * Automatically cleans up uploaded files if transaction or database operation fails.
 * 
 * @param {object} data - Sanitized request body
 * @param {Array} files - Uploaded multer file objects
 * @returns {Promise<object>}
 */
async function createCustomRequest(data, files = []) {
  const transaction = await sequelize.transaction();

  try {
    const canonicalPhone = normalizePhone(data.phone);
    const cleanName = (data.name || '').trim();
    const cleanEmail = data.email && data.email.trim() ? data.email.trim().toLowerCase() : null;
    const cleanCity = data.city && data.city.trim() ? data.city.trim() : null;
    const cleanAddress = data.delivery_location && data.delivery_location.trim() ? data.delivery_location.trim() : null;

    // 1. Customer deduplication by canonical phone
    let customer = await Customer.findOne({
      where: { phone: canonicalPhone },
      transaction
    });

    if (customer) {
      // Safely update profile fields if new values are provided
      const updates = {};
      if (cleanName && cleanName !== customer.name) updates.name = cleanName;
      if (cleanEmail && cleanEmail !== customer.email) updates.email = cleanEmail;
      if (cleanCity && !customer.city) updates.city = cleanCity;
      if (cleanAddress && !customer.address) updates.address = cleanAddress;

      if (Object.keys(updates).length > 0) {
        await customer.update(updates, { transaction });
      }
    } else {
      try {
        customer = await Customer.create({
          name: cleanName || 'Valued Customer',
          phone: canonicalPhone,
          email: cleanEmail,
          city: cleanCity,
          address: cleanAddress
        }, { transaction });
      } catch (custErr) {
        // Handle race condition on phone unique constraint
        if (custErr.name === 'SequelizeUniqueConstraintError') {
          customer = await Customer.findOne({
            where: { phone: canonicalPhone },
            transaction
          });
          if (customer && cleanName && cleanName !== customer.name) {
            await customer.update({ name: cleanName, email: cleanEmail || customer.email }, { transaction });
          }
        } else {
          throw custErr;
        }
      }
    }

    // 2. Generate unique reference number
    const referenceNumber = await generateReferenceNumber(transaction);

    // 3. Process measurements payload
    let parsedMeasurements = null;
    if (data.measurements) {
      if (typeof data.measurements === 'object') {
        parsedMeasurements = data.measurements;
      } else if (typeof data.measurements === 'string') {
        try {
          parsedMeasurements = JSON.parse(data.measurements);
        } catch (e) {
          parsedMeasurements = { raw_notes: data.measurements };
        }
      }
    }

    // 4. Validate and attach product_id if provided
    let verifiedProductId = null;
    if (data.product_id) {
      const prodId = parseInt(data.product_id, 10);
      if (!isNaN(prodId)) {
        const productExists = await Product.findByPk(prodId, { transaction });
        if (productExists) {
          verifiedProductId = prodId;
        }
      }
    }

    // 5. Create Custom Request record
    const customRequest = await CustomRequest.create({
      reference_number: referenceNumber,
      customer_id: customer ? customer.id : null,
      product_id: verifiedProductId,
      gender: data.gender || null,
      clothing_type: data.clothing_type.trim(),
      occasion: data.occasion ? data.occasion.trim() : null,
      preferred_fabric: data.preferred_fabric ? data.preferred_fabric.trim() : null,
      preferred_color: data.preferred_color ? data.preferred_color.trim() : null,
      measurements: parsedMeasurements,
      quantity: data.quantity ? parseInt(data.quantity, 10) : 1,
      budget_min: data.budget_min !== undefined && data.budget_min !== '' ? parseFloat(data.budget_min) : null,
      budget_max: data.budget_max !== undefined && data.budget_max !== '' ? parseFloat(data.budget_max) : null,
      delivery_location: cleanAddress || cleanCity,
      required_delivery_date: data.required_delivery_date || null,
      additional_requirements: data.additional_requirements ? data.additional_requirements.trim() : null,
      status: 'New'
    }, { transaction });

    // 6. Save image records if files were uploaded
    const savedImages = [];
    if (files && files.length > 0) {
      for (const file of files) {
        const relativeUrl = `/uploads/custom-requests/${path.basename(file.filename)}`;
        const imgRecord = await CustomRequestImage.create({
          custom_request_id: customRequest.id,
          image_url: relativeUrl,
          original_filename: file.originalname || 'reference-image'
        }, { transaction });

        savedImages.push({
          id: imgRecord.id,
          image_url: imgRecord.image_url,
          original_filename: imgRecord.original_filename
        });
      }
    }

    // 7. Commit database transaction
    await transaction.commit();

    return {
      reference_number: customRequest.reference_number,
      status: customRequest.status,
      customer: {
        name: customer.name,
        phone: customer.phone,
        email: customer.email
      },
      clothing_type: customRequest.clothing_type,
      occasion: customRequest.occasion,
      preferred_fabric: customRequest.preferred_fabric,
      preferred_color: customRequest.preferred_color,
      quantity: customRequest.quantity,
      images_count: savedImages.length,
      created_at: customRequest.createdAt
    };

  } catch (error) {
    // Rollback transaction on failure
    await transaction.rollback();

    // Cleanup newly uploaded files so no orphans remain on disk
    if (files && files.length > 0) {
      cleanupUploadedFiles(files);
    }

    throw error;
  }
}

/**
 * Public status lookup by reference number.
 * Exposes ONLY customer-safe fields.
 * Strictly hides internal notes, assigned staff, and internal pricing.
 * 
 * @param {string} referenceNumber 
 * @returns {Promise<object|null>}
 */
async function getByReferenceNumber(referenceNumber) {
  if (!referenceNumber) return null;

  const request = await CustomRequest.findOne({
    where: { reference_number: referenceNumber.trim().toUpperCase() },
    attributes: [
      'id',
      'reference_number',
      'clothing_type',
      'gender',
      'occasion',
      'preferred_fabric',
      'preferred_color',
      'quantity',
      'required_delivery_date',
      'expected_delivery_date',
      'status',
      'createdAt'
    ],
    include: [
      {
        model: CustomRequestImage,
        as: 'images',
        attributes: ['id', 'image_url', 'original_filename']
      },
      {
        model: Product,
        as: 'product',
        attributes: ['id', 'name', 'slug']
      }
    ]
  });

  if (!request) return null;

  return {
    reference_number: request.reference_number,
    status: request.status,
    clothing_type: request.clothing_type,
    gender: request.gender,
    occasion: request.occasion,
    preferred_fabric: request.preferred_fabric,
    preferred_color: request.preferred_color,
    quantity: request.quantity,
    required_delivery_date: request.required_delivery_date,
    expected_delivery_date: request.expected_delivery_date,
    product: request.product ? {
      id: request.product.id,
      name: request.product.name,
      slug: request.product.slug
    } : null,
    images: (request.images || []).map(img => ({
      id: img.id,
      image_url: img.image_url,
      original_filename: img.original_filename
    })),
    created_at: request.createdAt
  };
}

module.exports = {
  createCustomRequest,
  getByReferenceNumber
};
