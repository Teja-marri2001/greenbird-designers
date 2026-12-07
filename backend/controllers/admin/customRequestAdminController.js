'use strict';

const { Op } = require('sequelize');
const { CustomRequest, Customer, CustomRequestImage, Product } = require('../../models');

const VALID_STATUSES = [
  'New',
  'Contacted',
  'Requirement Confirmed',
  'Design Discussion',
  'Quote Sent',
  'Approved',
  'Stitching',
  'Quality Check',
  'Ready',
  'Delivered',
  'Cancelled'
];

/**
 * GET /api/admin/custom-requests
 * List customer custom design requests with filters and pagination
 */
const getCustomRequests = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      search,
      sort_by = 'created_at',
      sort_order = 'DESC'
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const offset = (pageNum - 1) * limitNum;

    const where = {};

    if (status && VALID_STATUSES.includes(status)) {
      where.status = status;
    }

    if (search && search.trim() !== '') {
      const term = `%${search.trim()}%`;
      where[Op.or] = [
        { reference_number: { [Op.like]: term } },
        { clothing_type: { [Op.like]: term } },
        { occasion: { [Op.like]: term } }
      ];
    }

    const { count, rows } = await CustomRequest.findAndCountAll({
      where,
      include: [
        {
          model: Customer,
          as: 'customer',
          attributes: ['id', 'name', 'phone', 'email', 'city']
        },
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'slug']
        },
        {
          model: CustomRequestImage,
          as: 'images',
          attributes: ['id', 'image_url', 'original_filename']
        }
      ],
      order: [[sort_by, sort_order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC']],
      limit: limitNum,
      offset,
      distinct: true
    });

    // Compute status counts for pipeline pills
    const statusCounts = {};
    for (const s of VALID_STATUSES) {
      statusCounts[s] = await CustomRequest.count({ where: { status: s } });
    }

    res.json({
      success: true,
      message: 'Custom requests retrieved successfully',
      data: {
        items: rows,
        requests: rows,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total: count,
          totalPages: Math.ceil(count / limitNum)
        },
        statusCounts
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/custom-requests/:id
 * Retrieve comprehensive details for a specific custom clothing requirement
 */
const getCustomRequestById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const request = await CustomRequest.findByPk(id, {
      include: [
        {
          model: Customer,
          as: 'customer'
        },
        {
          model: Product,
          as: 'product',
          attributes: ['id', 'name', 'slug', 'starting_price']
        },
        {
          model: CustomRequestImage,
          as: 'images'
        }
      ]
    });

    if (!request) {
      return res.status(404).json({
        success: false,
        message: `Custom request with ID ${id} not found.`
      });
    }

    res.json({
      success: true,
      message: 'Custom request details retrieved successfully',
      data: request
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/admin/custom-requests/:id/status
 * Update workflow stage, notes, quotation, or delivery date
 */
const updateRequestStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const request = await CustomRequest.findByPk(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: `Custom request with ID ${id} not found.`
      });
    }

    const { status, internal_notes, estimated_price, expected_delivery_date } = req.body;

    if (status && !VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${VALID_STATUSES.join(', ')}`
      });
    }

    const updates = {};
    if (status) updates.status = status;
    if (internal_notes !== undefined) updates.internal_notes = internal_notes;
    if (estimated_price !== undefined) updates.estimated_price = estimated_price ? parseFloat(estimated_price) : null;
    if (expected_delivery_date !== undefined) updates.expected_delivery_date = expected_delivery_date || null;

    await request.update(updates);

    res.json({
      success: true,
      message: `Request status updated to '${request.status}' successfully.`,
      data: request
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/admin/custom-requests/:id/notes
 * Append internal communication notes
 */
const addInternalNote = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { note } = req.body;

    if (!note || !note.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Note content cannot be empty.'
      });
    }

    const request = await CustomRequest.findByPk(id);
    if (!request) {
      return res.status(404).json({
        success: false,
        message: `Custom request with ID ${id} not found.`
      });
    }

    const timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
    const author = req.user?.name || 'Admin';
    const entry = `[${timestamp} - ${author}]: ${note.trim()}`;

    const existingNotes = request.internal_notes ? `${request.internal_notes}\n${entry}` : entry;
    await request.update({ internal_notes: existingNotes });

    res.json({
      success: true,
      message: 'Internal note appended successfully.',
      data: { internal_notes: existingNotes }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCustomRequests,
  getCustomRequestById,
  updateRequestStatus,
  addInternalNote,
  VALID_STATUSES
};

