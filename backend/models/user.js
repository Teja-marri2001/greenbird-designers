'use strict';
const { Model } = require('sequelize');
const bcrypt = require('bcryptjs');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // User hasMany CustomRequest as assignedRequests
      if (models.CustomRequest) {
        User.hasMany(models.CustomRequest, {
          foreignKey: 'assigned_to',
          as: 'assignedRequests'
        });
      }
    }

    /**
     * Compare a plain-text password with the stored bcrypt password hash
     * @param {string} plainTextPassword 
     * @returns {Promise<boolean>}
     */
    async isValidPassword(plainTextPassword) {
      if (!plainTextPassword || !this.password_hash) return false;
      return bcrypt.compare(plainTextPassword, this.password_hash);
    }

    /**
     * Redact sensitive fields (password_hash) from serialization
     */
    toJSON() {
      const values = { ...this.get() };
      delete values.password_hash;
      return values;
    }
  }

  User.init({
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
        notEmpty: { msg: 'Name is required' }
      }
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true,
      validate: {
        isEmail: { msg: 'Must be a valid email address' },
        notEmpty: { msg: 'Email is required' }
      }
    },
    password_hash: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: 'Password hash is required' }
      }
    },
    role: {
      type: DataTypes.ENUM('SUPER_ADMIN', 'ADMIN'),
      allowNull: false,
      defaultValue: 'ADMIN',
      validate: {
        isIn: {
          args: [['SUPER_ADMIN', 'ADMIN']],
          msg: 'Role must be either SUPER_ADMIN or ADMIN'
        }
      }
    },
    is_active: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    last_login_at: {
      type: DataTypes.DATE,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'User',
    tableName: 'users',
    underscored: true,
    timestamps: true
  });

  return User;
};
