'use strict';

const express = require('express');
const router = express.Router();
const cmsController = require('../../controllers/client/cmsController');

router.get('/settings', cmsController.getPublicSettings);
router.get('/content', cmsController.getPublicCmsContent);
router.get('/content/:section', cmsController.getPublicCmsSection);

module.exports = router;

