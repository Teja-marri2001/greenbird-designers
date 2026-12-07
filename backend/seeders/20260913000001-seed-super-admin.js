'use strict';

const bcrypt = require('bcryptjs');
require('dotenv').config();

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const email = (process.env.SUPER_ADMIN_EMAIL || 'superadmin@greenbirddesigners.com').trim().toLowerCase();
    const plainPassword = process.env.SUPER_ADMIN_PASSWORD || 'GreenBird@Admin2026';

    if (!plainPassword || plainPassword.length < 8) {
      throw new Error('SUPER_ADMIN_PASSWORD must be at least 8 characters long.');
    }

    const saltRounds = 10;
    const password_hash = await bcrypt.hash(plainPassword, saltRounds);

    // Check if user already exists to ensure idempotency
    const [existingUsers] = await queryInterface.sequelize.query(
      `SELECT id FROM users WHERE email = :email LIMIT 1`,
      {
        replacements: { email }
      }
    );

    if (existingUsers && existingUsers.length > 0) {
      // Update existing record
      await queryInterface.bulkUpdate('users', {
        name: 'Master Atelier Super Admin',
        password_hash,
        role: 'SUPER_ADMIN',
        is_active: true,
        updated_at: new Date()
      }, { email });
      console.log('✅ Super Admin account updated successfully.');
    } else {
      // Insert new super admin record
      await queryInterface.bulkInsert('users', [{
        name: 'Master Atelier Super Admin',
        email,
        password_hash,
        role: 'SUPER_ADMIN',
        is_active: true,
        last_login_at: null,
        created_at: new Date(),
        updated_at: new Date()
      }]);
      console.log('✅ Initial Super Admin account seeded successfully.');
    }
  },

  async down(queryInterface, Sequelize) {
    const email = (process.env.SUPER_ADMIN_EMAIL || 'superadmin@greenbirddesigners.com').trim().toLowerCase();
    await queryInterface.bulkDelete('users', { email }, {});
  }
};
