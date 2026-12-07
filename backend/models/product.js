'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Product extends Model {
    static associate(models) {
      // Product belongsTo Category
      Product.belongsTo(models.Category, {
        foreignKey: 'category_id',
        as: 'category'
      });

      // Product hasMany ProductImage
      Product.hasMany(models.ProductImage, {
        foreignKey: 'product_id',
        as: 'images'
      });

      // Product hasMany CustomRequest
      if (models.CustomRequest) {
        Product.hasMany(models.CustomRequest, {
          foreignKey: 'product_id',
          as: 'customRequests'
        });
      }

      // Product hasMany OrderItem
      if (models.OrderItem) {
        Product.hasMany(models.OrderItem, {
          foreignKey: 'product_id',
          as: 'orderItems'
        });
      }
    }
  }

  Product.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    category_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'categories',
        key: 'id'
      },
      validate: {
        notNull: { msg: 'Category ID is required' }
      }
    },
    gender: {
      type: DataTypes.STRING(20),
      allowNull: true,
      defaultValue: null,
      validate: {
        isValidGender(value) {
          if (value !== null && value !== undefined && value !== '') {
            const valid = ['men', 'women', 'unisex'];
            if (!valid.includes(value.toLowerCase())) {
              throw new Error('Gender must be either "men", "women", or "unisex"');
            }
          }
        }
      }
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Product name is required' }
      }
    },
    slug: {
      type: DataTypes.STRING(255),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: { msg: 'Product slug is required' },
        is: {
          args: /^[a-z0-9-]+$/,
          msg: 'Slug must contain only lowercase letters, numbers, and hyphens'
        }
      }
    },
    short_description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    fabric: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    colors: {
      type: DataTypes.JSON,
      allowNull: true,
      get() {
        const rawValue = this.getDataValue('colors');
        if (!rawValue) return [];
        if (typeof rawValue === 'object') return rawValue;
        try {
          return JSON.parse(rawValue);
        } catch (e) {
          return [];
        }
      },
      set(val) {
        if (typeof val === 'object') {
          this.setDataValue('colors', val);
        } else if (typeof val === 'string') {
          try {
            this.setDataValue('colors', JSON.parse(val));
          } catch (e) {
            this.setDataValue('colors', [val]);
          }
        }
      }
    },
    customization_options: {
      type: DataTypes.JSON,
      allowNull: true,
      get() {
        const rawValue = this.getDataValue('customization_options');
        if (!rawValue) return [];
        if (typeof rawValue === 'object') return rawValue;
        try {
          return JSON.parse(rawValue);
        } catch (e) {
          return [];
        }
      },
      set(val) {
        if (typeof val === 'object') {
          this.setDataValue('customization_options', val);
        } else if (typeof val === 'string') {
          try {
            this.setDataValue('customization_options', JSON.parse(val));
          } catch (e) {
            this.setDataValue('customization_options', [val]);
          }
        }
      }
    },
    starting_price: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true
    },
    estimated_stitching_days: {
      type: DataTypes.INTEGER,
      allowNull: true
    },
    is_available: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    is_featured: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false
    },
    is_published: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    }
  }, {
    sequelize,
    modelName: 'Product',
    tableName: 'products',
    underscored: true,
    timestamps: true,
    paranoid: true, // Enables deleted_at soft delete
    deletedAt: 'deleted_at'
  });

  return Product;
};
