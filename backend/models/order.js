'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    static associate(models) {
      Order.belongsTo(models.Customer, {
        foreignKey: 'customer_id',
        as: 'customer'
      });

      Order.hasMany(models.OrderItem, {
        foreignKey: 'order_id',
        as: 'items'
      });
    }
  }

  Order.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    order_number: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'customers',
        key: 'id'
      }
    },
    customer_name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Customer name is required' }
      }
    },
    customer_email: {
      type: DataTypes.STRING(150),
      allowNull: true
    },
    customer_phone: {
      type: DataTypes.STRING(50),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Customer phone is required' }
      }
    },
    shipping_address: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    state: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    pincode: {
      type: DataTypes.STRING(20),
      allowNull: true
    },
    total_amount: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      defaultValue: 0.00
    },
    payment_status: {
      type: DataTypes.ENUM('Pending', 'Paid', 'Failed', 'Refunded'),
      allowNull: false,
      defaultValue: 'Paid'
    },
    payment_method: {
      type: DataTypes.STRING(50),
      allowNull: false,
      defaultValue: 'UPI / Online'
    },
    status: {
      type: DataTypes.ENUM(
        'New',
        'Confirmed',
        'Fabric Sourced',
        'Cutting',
        'Stitching',
        'Embroidery',
        'Quality Check',
        'Ready to Ship',
        'Dispatched',
        'Delivered',
        'Cancelled'
      ),
      allowNull: false,
      defaultValue: 'New'
    },
    stitching_stage: {
      type: DataTypes.STRING(100),
      allowNull: false,
      defaultValue: 'Fabric Sourced'
    },
    stitching_notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    tracking_number: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    tracking_url: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    delivery_date: {
      type: DataTypes.DATEONLY,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Order',
    tableName: 'orders',
    underscored: true,
    timestamps: true,
    paranoid: true,
    deletedAt: 'deleted_at'
  });

  return Order;
};

