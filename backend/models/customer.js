'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Customer extends Model {
    static associate(models) {
      // Customer hasMany CustomRequest
      Customer.hasMany(models.CustomRequest, {
        foreignKey: 'customer_id',
        as: 'customRequests'
      });

      // Customer hasMany Order
      if (models.Order) {
        Customer.hasMany(models.Order, {
          foreignKey: 'customer_id',
          as: 'orders'
        });
      }
    }
  }

  Customer.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    name: {
      type: DataTypes.STRING(150),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Customer name is required' }
      }
    },
    phone: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'Phone number is required' }
      }
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: true,
      validate: {
        isEmail: { msg: 'Please provide a valid email address' }
      }
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    address: {
      type: DataTypes.TEXT,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Customer',
    tableName: 'customers',
    underscored: true,
    timestamps: true
  });

  return Customer;
};
