'use strict';

const customRequestService = require('../../services/client/customRequestService');

/**
 * Client Controller for Custom Request submissions and public status inquiries
 */
const customRequestController = {
  /**
   * POST /api/custom-requests
   * Handles multi-part custom design requests with reference images
   */
  async create(req, res, next) {
    try {
      const result = await customRequestService.createCustomRequest(req.body, req.files || []);

      return res.status(201).json({
        success: true,
        message: 'Your custom design request has been received successfully.',
        data: result
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/custom-requests/:referenceNumber
   * Public-safe reference status lookup
   */
  async getByReference(req, res, next) {
    try {
      const { referenceNumber } = req.params;
      const data = await customRequestService.getByReferenceNumber(referenceNumber);

      if (!data) {
        return res.status(404).json({
          success: false,
          message: `Custom request with reference "${referenceNumber}" was not found.`,
          data: null
        });
      }

      return res.status(200).json({
        success: true,
        data
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = customRequestController;
