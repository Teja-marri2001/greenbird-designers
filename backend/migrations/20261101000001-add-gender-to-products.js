'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    // 1. Add gender column to products table
    await queryInterface.addColumn('products', 'gender', {
      type: Sequelize.STRING(20),
      allowNull: true,
      defaultValue: null,
      after: 'category_id'
    });

    // 2. Add index for gender filtering performance
    await queryInterface.addIndex('products', ['gender'], {
      name: 'idx_products_gender'
    });

    // 3. Safely populate existing 6 products with their verified collection gender
    // ID 1: Emerald Raw Silk Heritage Lehenga -> Women's
    // ID 2: Ivory & Gold Royal Jodhpuri Bandhgala -> Men's
    // ID 3: Midnight Velvet & Zari Draped Cocktail Saree -> Women's
    // ID 4: Rose Gold Banarasi Silk Floor-Length Anarkali -> Women's
    // ID 5: Asymmetrical Raw Silk Kurta & Bundi Set -> Men's
    // ID 6: Custom Concept: Hand-Embroidered Cape & Sharara Set -> Women's
    await queryInterface.bulkUpdate('products', { gender: 'women' }, { id: 1 });
    await queryInterface.bulkUpdate('products', { gender: 'men' }, { id: 2 });
    await queryInterface.bulkUpdate('products', { gender: 'women' }, { id: 3 });
    await queryInterface.bulkUpdate('products', { gender: 'women' }, { id: 4 });
    await queryInterface.bulkUpdate('products', { gender: 'men' }, { id: 5 });
    await queryInterface.bulkUpdate('products', { gender: 'women' }, { id: 6 });
  },

  async down(queryInterface, Sequelize) {
    // 1. Remove index
    await queryInterface.removeIndex('products', 'idx_products_gender');

    // 2. Remove column
    await queryInterface.removeColumn('products', 'gender');
  }
};

