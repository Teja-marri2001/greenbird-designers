'use strict';

const dashboardService = require('../../services/admin/dashboardService');

const dashboardController = {
  /**
   * GET /api/admin/dashboard
   * Returns authenticated admin business metrics, request status distribution, and recent activity
   */
  async getDashboard(req, res, next) {
    try {
      const data = await dashboardService.getDashboardData();

      return res.status(200).json({
        success: true,
        message: 'Dashboard metrics retrieved successfully',
        data
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = dashboardController;
