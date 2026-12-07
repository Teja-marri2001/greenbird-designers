'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('custom_requests', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      reference_number: {
        type: Sequelize.STRING(50),
        allowNull: false,
        unique: true
      },
      customer_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'customers',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      product_id: {
        type: Sequelize.INTEGER,
        allowNull: true,
        references: {
          model: 'products',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      gender: {
        type: Sequelize.STRING(50),
        allowNull: true
      },
      clothing_type: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      occasion: {
        type: Sequelize.STRING(150),
        allowNull: true
      },
      preferred_fabric: {
        type: Sequelize.STRING(150),
        allowNull: true
      },
      preferred_color: {
        type: Sequelize.STRING(150),
        allowNull: true
      },
      measurements: {
        type: Sequelize.JSON,
        allowNull: true
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 1
      },
      budget_min: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      budget_max: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      delivery_location: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      required_delivery_date: {
        type: Sequelize.DATEONLY,
        allowNull: true
      },
      additional_requirements: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM(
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
        type: Sequelize.INTEGER,
        allowNull: true
      },
      estimated_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      expected_delivery_date: {
        type: Sequelize.DATEONLY,
        allowNull: true
      },
      internal_notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      created_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP')
      },
      updated_at: {
        allowNull: false,
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP')
      }
    });

    // Add indexes for foreign keys, status, and delivery dates
    await queryInterface.addIndex('custom_requests', ['customer_id'], { name: 'idx_custom_requests_customer_id' });
    await queryInterface.addIndex('custom_requests', ['product_id'], { name: 'idx_custom_requests_product_id' });
    await queryInterface.addIndex('custom_requests', ['status'], { name: 'idx_custom_requests_status' });
    await queryInterface.addIndex('custom_requests', ['required_delivery_date'], { name: 'idx_custom_requests_req_date' });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('custom_requests');
  }
};
