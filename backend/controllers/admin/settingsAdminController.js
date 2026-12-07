'use strict';

const { Setting, CmsContent } = require('../../models');

/**
 * GET /api/admin/settings
 * Fetch all system settings as a key-value dictionary and list
 */
const getSettings = async (req, res, next) => {
  try {
    const settings = await Setting.findAll({
      order: [['group', 'ASC'], ['key', 'ASC']]
    });

    const settingsMap = {};
    settings.forEach(s => {
      settingsMap[s.key] = s.value;
    });

    res.json({
      success: true,
      data: {
        settings: settingsMap,
        raw: settings
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/admin/settings
 * Bulk update or upsert settings
 */
const updateSettings = async (req, res, next) => {
  try {
    const payload = req.body.settings || req.body;

    if (typeof payload !== 'object' || payload === null) {
      return res.status(400).json({
        success: false,
        message: 'Invalid settings payload. Expected an object with key-value pairs.'
      });
    }

    const updatedKeys = [];

    for (const [key, value] of Object.entries(payload)) {
      if (typeof key === 'string' && key.trim() !== '') {
        const cleanKey = key.trim();
        const strVal = value !== null && value !== undefined ? String(value) : '';

        const existing = await Setting.findOne({ where: { key: cleanKey } });
        if (existing) {
          await existing.update({ value: strVal });
        } else {
          await Setting.create({
            key: cleanKey,
            value: strVal,
            group: 'general',
            is_public: true
          });
        }
        updatedKeys.push(cleanKey);
      }
    }

    const allSettings = await Setting.findAll();
    const settingsMap = {};
    allSettings.forEach(s => {
      settingsMap[s.key] = s.value;
    });

    res.json({
      success: true,
      message: `Updated ${updatedKeys.length} settings successfully.`,
      data: settingsMap
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/admin/settings/cms
 * Fetch all CMS content sections
 */
const getCmsSections = async (req, res, next) => {
  try {
    const sections = await CmsContent.findAll({
      order: [['section', 'ASC']]
    });

    const cmsMap = {};
    sections.forEach(s => {
      cmsMap[s.section] = s;
    });

    res.json({
      success: true,
      data: {
        sections: cmsMap,
        list: sections
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * PUT /api/admin/settings/cms/:section
 * Update or create a CMS content section
 */
const updateCmsSection = async (req, res, next) => {
  try {
    const { section } = req.params;
    const { title, subtitle, content, image_url, metadata, is_active } = req.body;

    let cmsSection = await CmsContent.findOne({ where: { section } });

    if (cmsSection) {
      await cmsSection.update({
        title: title !== undefined ? title : cmsSection.title,
        subtitle: subtitle !== undefined ? subtitle : cmsSection.subtitle,
        content: content !== undefined ? content : cmsSection.content,
        image_url: image_url !== undefined ? image_url : cmsSection.image_url,
        metadata: metadata !== undefined ? metadata : cmsSection.metadata,
        is_active: is_active !== undefined ? is_active : cmsSection.is_active
      });
    } else {
      cmsSection = await CmsContent.create({
        section,
        title: title || '',
        subtitle: subtitle || '',
        content: content || '',
        image_url: image_url || null,
        metadata: metadata || {},
        is_active: is_active !== undefined ? is_active : true
      });
    }

    res.json({
      success: true,
      message: `CMS Section '${section}' saved successfully.`,
      data: cmsSection
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSettings,
  updateSettings,
  getCmsSections,
  updateCmsSection
};

