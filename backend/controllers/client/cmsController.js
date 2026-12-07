'use strict';

const { Setting, CmsContent } = require('../../models');

/**
 * GET /api/cms/settings
 * Public endpoint to fetch public site settings (contact info, WhatsApp, address, etc.)
 */
const getPublicSettings = async (req, res, next) => {
  try {
    const settings = await Setting.findAll({
      where: { is_public: true },
      attributes: ['key', 'value', 'group']
    });

    const settingsMap = {};
    settings.forEach(s => {
      settingsMap[s.key] = s.value;
    });

    res.json({
      success: true,
      data: settingsMap
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/cms/content
 * Public endpoint to fetch all active CMS sections
 */
const getPublicCmsContent = async (req, res, next) => {
  try {
    const sections = await CmsContent.findAll({
      where: { is_active: true },
      attributes: ['section', 'title', 'subtitle', 'content', 'image_url', 'metadata']
    });

    const sectionsMap = {};
    sections.forEach(s => {
      sectionsMap[s.section] = s;
    });

    res.json({
      success: true,
      data: sectionsMap
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/cms/content/:section
 * Public endpoint to fetch a single active CMS section
 */
const getPublicCmsSection = async (req, res, next) => {
  try {
    const { section } = req.params;
    const item = await CmsContent.findOne({
      where: { section, is_active: true },
      attributes: ['section', 'title', 'subtitle', 'content', 'image_url', 'metadata']
    });

    if (!item) {
      return res.status(404).json({
        success: false,
        message: `CMS Section '${section}' not found.`
      });
    }

    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPublicSettings,
  getPublicCmsContent,
  getPublicCmsSection
};

