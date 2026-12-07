'use strict';

const express = require('express');
const router = express.Router();
const customRequestController = require('../../controllers/client/customRequestController');
const { customRequestUpload } = require('../../middleware/uploadMiddleware');
const { validateCustomRequest } = require('../../validators/customRequestValidator');

/**
 * @route   POST /api/custom-requests
 * @desc    Submit a custom design requirement with optional reference images
 * @access  Public
 */
router.post('/', customRequestUpload, validateCustomRequest, customRequestController.create);

/**
 * @route   GET /api/custom-requests/:referenceNumber
 * @desc    Public status inquiry by reference number
 * @access  Public
 */
router.get('/:referenceNumber', customRequestController.getByReference);

module.exports = router;