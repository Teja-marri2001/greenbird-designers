'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class CmsContent extends Model {}

  CmsContent.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    section: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'Section key is required' }
      }
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    subtitle: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    image_url: {
      type: DataTypes.STRING(500),
      allowNull: true
    },
    metadata: {
      type: DataTypes.JSON,
      allowNull: true,
      get() {
        const rawValue = this.getDataValue('metadata');
        if (!rawValue) return {};
        if (typeof rawValue === 'object') return rawValue;
        try {
          return JSON.parse(rawValue);
        } catch (e) {
          return {};
        }
      }
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  }, {
    sequelize,
    modelName: 'CmsContent',
    tableName: 'cms_contents',
    underscored: true,
    timestamps: true
  });

  return CmsContent;
};

