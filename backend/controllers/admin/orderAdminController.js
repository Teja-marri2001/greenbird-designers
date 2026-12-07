'use strict';

const { Op } = require('sequelize');
const { Order, OrderItem, Customer, Product, sequelize } = require('../../models');

const ORDER_STATUSES = [
  'New',
  'Confirmed',
  'Fabric Sourced',
  'Cutting',
  'Stitching',
  'Embroidery',
  'Quality Check',
  'Ready to Ship',
  'Dispatched',
  'Delivered',
  'Cancelled'
];

/**
 * GET /api/admin/orders
 * List orders with search, filtering, and pagination
 */
const getOrders = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      payment_status,
      search,
      sort_by = 'created_at',
      sort_order = 'DESC'
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(100, Math.max(1, parseInt(limit, 10) || 10));
    const offset = (pageNum - 1) * limitNum;

    const where = {};

    if (status && ORDER_STATUSES.includes(status)) {
      where.status = status;
    }

    if (payment_status) {
      where.payment_status = payment_status;
    }

    if (search && search.trim() !== '') {
      const term = `%${search.trim()}%`;
      where[Op.or] = [
        { order_number: { [Op.like]: term } },
        { customer_name: { [Op.like]: term } },
        { customer_phone: { [Op.like]: term } }
      ];
    }

    const { count, rows } = await Order.findAndCountAll({
      where,
      include: [
        {
          model: OrderItem,
          as: 'items'
        }
      ],
      order: [[sort_by, sort_order.toUpperCase() === 'ASC' ? 'ASC' : 'DESC']],
      limit: limitNum,
      offset,
      distinct: true
    });

    const [totalInProduction, totalReady, totalDelivered] = await Promise.all([
      Order.count({ where: { status: ['Cutting', 'Stitching', 'Embroidery', 'Quality Check'] } }),
      Order.count({ where: { status: 'Ready to Ship' } }),
      Order.count({ where: { status: 'Delivered' } })
    ]);

    res.json({
      success: true,
      message: 'Orders retrieved successfully',
      data: {
        items: rows,
        orders: rows,
        pagination: {
          page: pageNum,
          limit: limitNum,
          total: count,
          totalPages: Math.ceil(count / limitNum)
        },
        counts: {
          total: count,
          inProduction: totalInProduction,
          readyToShip: totalReady,
          delivered: totalDelivered
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/orders/:id
 * Retrieve single order with full item specifications and measurements
 */
const getOrderById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id, {
      include: [
        {
          model: OrderItem,
          as: 'items',
          include: [
            {
              model: Product,
              as: 'product',
              attributes: ['id', 'name', 'slug', 'starting_price']
            }
          ]
        },
        {
          model: Customer,
          as: 'customer'
        }
      ]
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Order with ID ${id} not found.`
      });
    }

    res.json({
      success: true,
      message: 'Order details retrieved successfully',
      data: order
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/admin/orders
 * Create manual client bespoke order
 */
const createOrder = async (req, res, next) => {
  const transaction = await sequelize.transaction();
  try {
    const {
      customer_name,
      customer_phone,
      customer_email,
      shipping_address,
      city,
      state,
      pincode,
      payment_method = 'UPI / Online',
      payment_status = 'Paid',
      items = []
    } = req.body;

    if (!customer_name || !customer_phone) {
      await transaction.rollback();
      return res.status(400).json({
        success: false,
        message: 'Customer name and phone number are required.'
      });
    }

    // Generate unique order number
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `GB-ORD-${dateStr}-${randSuffix}`;

    let totalAmount = 0;
    items.forEach(it => {
      const q = parseInt(it.quantity, 10) || 1;
      const p = parseFloat(it.unit_price) || 0;
      totalAmount += q * p;
    });

    const order = await Order.create({
      order_number: orderNumber,
      customer_name: customer_name.trim(),
      customer_phone: customer_phone.trim(),
      customer_email: customer_email || null,
      shipping_address: shipping_address || null,
      city: city || null,
      state: state || null,
      pincode: pincode || null,
      total_amount: totalAmount,
      payment_method,
      payment_status,
      status: 'Confirmed',
      stitching_stage: 'Fabric Sourced'
    }, { transaction });

    if (items.length > 0) {
      const itemRecords = items.map(it => ({
        order_id: order.id,
        product_id: it.product_id || null,
        product_name: it.product_name || 'Bespoke Creation',
        product_slug: it.product_slug || null,
        gender: it.gender || 'women',
        image_url: it.image_url || null,
        quantity: parseInt(it.quantity, 10) || 1,
        unit_price: parseFloat(it.unit_price) || 0,
        total_price: (parseInt(it.quantity, 10) || 1) * (parseFloat(it.unit_price) || 0),
        measurements: it.measurements || {},
        customization_notes: it.customization_notes || null
      }));
      await OrderItem.bulkCreate(itemRecords, { transaction });
    }

    await transaction.commit();

    const created = await Order.findByPk(order.id, {
      include: [{ model: OrderItem, as: 'items' }]
    });

    res.status(201).json({
      success: true,
      message: 'Order created successfully.',
      data: created
    });
  } catch (error) {
    await transaction.rollback();
    next(error);
  }
};

/**
 * PATCH /api/admin/orders/:id/status
 * Update stitching workflow stage and production notes
 */
const updateOrderStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Order with ID ${id} not found.`
      });
    }

    const { status, stitching_stage, stitching_notes, delivery_date } = req.body;

    if (status && !ORDER_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Allowed values: ${ORDER_STATUSES.join(', ')}`
      });
    }

    const updates = {};
    if (status) updates.status = status;
    if (stitching_stage) updates.stitching_stage = stitching_stage;
    if (stitching_notes !== undefined) updates.stitching_notes = stitching_notes;
    if (delivery_date !== undefined) updates.delivery_date = delivery_date;

    await order.update(updates);

    res.json({
      success: true,
      message: `Order #${order.order_number} status updated to '${order.status}'.`,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/admin/orders/:id/tracking
 * Update shipment tracking details
 */
const updateTracking = async (req, res, next) => {
  try {
    const { id } = req.params;
    const order = await Order.findByPk(id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: `Order with ID ${id} not found.`
      });
    }

    const { tracking_number, tracking_url, delivery_date } = req.body;

    await order.update({
      tracking_number: tracking_number || null,
      tracking_url: tracking_url || null,
      delivery_date: delivery_date || order.delivery_date,
      status: 'Dispatched'
    });

    res.json({
      success: true,
      message: `Tracking updated for order #${order.order_number}.`,
      data: order
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getOrders,
  getOrderById,
  createOrder,
  updateOrderStatus,
  updateTracking,
  ORDER_STATUSES
};

