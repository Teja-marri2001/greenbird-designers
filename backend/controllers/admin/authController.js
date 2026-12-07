'use strict';

const authService = require('../../services/admin/authService');
const { getAuthCookieOptions } = require('../../utils/cookieUtils');

const authController = {
  /**
   * POST /api/auth/login
   * Authenticates admin user and sets HttpOnly cookie.
   * Does NOT return JWT token in the JSON body.
   */
  async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const { user, token } = await authService.login(email, password);

      // Set secure HttpOnly cookie
      res.cookie('gb_admin_token', token, getAuthCookieOptions());

      return res.status(200).json({
        success: true,
        message: 'Logged in successfully',
        user
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * POST /api/auth/logout
   * Clears the HttpOnly authentication cookie
   */
  async logout(req, res, next) {
    try {
      res.clearCookie('gb_admin_token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/'
      });

      return res.status(200).json({
        success: true,
        message: 'Logged out successfully'
      });
    } catch (error) {
      next(error);
    }
  },

  /**
   * GET /api/auth/me
   * Returns current authenticated user profile
   */
  async me(req, res, next) {
    try {
      return res.status(200).json({
        success: true,
        user: req.user.toJSON()
      });
    } catch (error) {
      next(error);
    }
  }
};

module.exports = authController;
