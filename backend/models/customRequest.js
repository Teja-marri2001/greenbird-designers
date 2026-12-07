'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class CustomRequest extends Model {
    static associate(models) {
      // CustomRequest belongsTo Customer
      CustomRequest.belongsTo(models.Customer, {
        foreignKey: 'customer_id',
        as: 'customer'
      });

      // CustomRequest belongsTo Product
      CustomRequest.belongsTo(models.Product, {
        foreignKey: 'product_id',
        as: 'product'
      });

      // CustomRequest hasMany CustomRequestImage
      CustomRequest.hasMany(models.CustomRequestImage, {
        foreignKey: 'custom_request_id',
        as: 'images'
      });

      // Assigned user relationship (ready for Phase 5 if User model exists)
      if (models.User) {
        CustomRequest.belongsTo(models.User, {
          foreignKey: 'assigned_to',
          as: 'assignedUser'
        });
      }
    }
  }

  CustomRequest.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    reference_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'Reference number is required' }
      }
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'customers',
        key: 'id'
      }
    },
    product_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'products',
        key: 'id'
      }
    },
    gender: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    clothing_type: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Clothing type is required' }
      }
    },
    occasion: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    preferred_fabric: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    preferred_color: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    measurements: {
      type: DataTypes.JSON,
      allowNull: true
    },
    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 1,
      validate: {
        min: { args: [1], msg: 'Quantity must be at least 1' }
      }
    },
    budget_min: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    budget_max: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    delivery_location: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    required_delivery_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    additional_requirements: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM(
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
      ),
      allowNull: false,
      defaultValue: 'New'
    },
    assigned_to: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    estimated_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    expected_delivery_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    },
    internal_notes: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'CustomRequest',
    tableName: 'custom_requests',
    underscored: true,
    timestamps: true
  });

  return CustomRequest;
};
