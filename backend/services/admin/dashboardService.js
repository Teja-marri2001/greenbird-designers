'use strict';

const { Op } = require('sequelize');
const { Product, Category, Customer, CustomRequest, Order, sequelize } = require('../../models');

// The 11 official lifecycle statuses established in Phase 4
const CUSTOM_REQUEST_STATUSES = [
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
 * Admin Dashboard Service
 * Fetches real database aggregate metrics and recent records for the admin overview.
 */
async function getDashboardData() {
  // 1. Run aggregate count queries in parallel for efficiency
  const [
    totalProducts,
    publishedProducts,
    featuredProducts,
    totalCategories,
    activeCategories,
    totalCustomers,
    totalRequests,
    activeRequests,
    statusGroupResults,
    recentRequests,
    recentCustomers,
    totalOrders,
    inProductionOrders,
    dispatchedOrders,
    deliveredOrders,
    recentOrders
  ] = await Promise.all([
    Product.count(),
    Product.count({ where: { is_published: true } }),
    Product.count({ where: { is_published: true, is_featured: true } }),
    Category.count(),
    Category.count({ where: { is_active: true } }),
    Customer.count(),
    CustomRequest.count(),
    CustomRequest.count({
      where: {
        status: {
          [Op.notIn]: ['Delivered', 'Cancelled']
        }
      }
    }),
    CustomRequest.findAll({
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('id')), 'count']
      ],
      group: ['status'],
      raw: true
    }),
    CustomRequest.findAll({
      attributes: [
        'id',
        'reference_number',
        'clothing_type',
        'occasion',
        'status',
        'created_at'
      ],
      include: [
        {
          model: Customer,
          as: 'customer',
          attributes: ['id', 'name', 'phone']
        }
      ],
      order: [['created_at', 'DESC']],
      limit: 5
    }),
    Customer.findAll({
      attributes: ['id', 'name', 'phone', 'email', 'created_at'],
      order: [['created_at', 'DESC']],
      limit: 5
    }),
    Order.count(),
    Order.count({
      where: {
        status: {
          [Op.in]: ['Confirmed', 'In Production', 'Quality Check', 'Ready to Ship']
        }
      }
    }),
    Order.count({ where: { status: 'Dispatched' } }),
    Order.count({ where: { status: 'Delivered' } }),
    Order.findAll({
      attributes: [
        'id',
        'order_number',
        'status',
        'stitching_stage',
        'total_amount',
        'delivery_date',
        'created_at'
      ],
      include: [
        {
          model: Customer,
          as: 'customer',
          attributes: ['id', 'name', 'phone']
        }
      ],
      order: [['created_at', 'DESC']],
      limit: 5
    })
  ]);

  // 2. Build complete status count dictionary initialized to 0 for all 11 phases
  const requestStatus = {};
  for (const status of CUSTOM_REQUEST_STATUSES) {
    requestStatus[status] = 0;
  }
  for (const item of statusGroupResults) {
    if (item.status && requestStatus.hasOwnProperty(item.status)) {
      requestStatus[item.status] = parseInt(item.count, 10) || 0;
    }
  }

  // 3. Format summary metrics
  const summary = {
    products: {
      total: totalProducts,
      published: publishedProducts,
      featured: featuredProducts
    },
    categories: {
      total: totalCategories,
      active: activeCategories
    },
    customers: {
      total: totalCustomers
    },
    customRequests: {
      total: totalRequests,
      active: activeRequests
    },
    orders: {
      total: totalOrders,
      inProduction: inProductionOrders,
      dispatched: dispatchedOrders,
      delivered: deliveredOrders
    }
  };

  return {
    summary,
    requestStatus,
    recentRequests,
    recentCustomers,
    recentOrders
  };
}

module.exports = {
  getDashboardData,
  CUSTOM_REQUEST_STATUSES
};
