'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class CustomRequestImage extends Model {
    static associate(models) {
      // CustomRequestImage belongsTo CustomRequest
      CustomRequestImage.belongsTo(models.CustomRequest, {
        foreignKey: 'custom_request_id',
        as: 'customRequest'
      });
    }
  }

  CustomRequestImage.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    custom_request_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'custom_requests',
        key: 'id'
      },
      validate: {
        notNull: { msg: 'Custom request ID is required' }
      }
    },
    image_url: {
      type: DataTypes.STRING(500),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Image URL is required' }
      }
    },
    original_filename: {
      type: DataTypes.STRING(255),
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'CustomRequestImage',
    tableName: 'custom_request_images',
    underscored: true,
    timestamps: true
  });

  return CustomRequestImage;
};
