'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('products', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      category_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'categories',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
      },
      name: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      slug: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: true
      },
      short_description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      fabric: {
        type: Sequelize.STRING(255),
        allowNull: true
      },
      colors: {
        type: Sequelize.JSON,
        allowNull: true
      },
      customization_options: {
        type: Sequelize.JSON,
        allowNull: true
      },
      starting_price: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      estimated_stitching_days: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      is_available: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      is_featured: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      is_published: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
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
      },
      deleted_at: {
        type: Sequelize.DATE,
        allowNull: true
      }
    });

    // Add indexes for category, slug, publication status, featured status, availability
    await queryInterface.addIndex('products', ['category_id'], { name: 'idx_products_category_id' });
    await queryInterface.addIndex('products', ['is_published'], { name: 'idx_products_is_published' });
    await queryInterface.addIndex('products', ['is_featured'], { name: 'idx_products_is_featured' });
    await queryInterface.addIndex('products', ['is_available'], { name: 'idx_products_is_available' });
    await queryInterface.addIndex('products', ['deleted_at'], { name: 'idx_products_deleted_at' });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('products');
  }
};
