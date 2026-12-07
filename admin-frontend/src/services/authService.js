import api from './api';

/**
 * Authentication Service for Admin Portal
 * Uses pure HttpOnly cookie authentication (browser-managed)
 */
export const authService = {
  /**
   * Login with email and password
   * Server responds with HTTP 200, user profile, and sets HttpOnly cookie gb_admin_token
   */
  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    return response;
  },

  /**
   * Log out current session
   * Server clears the HttpOnly cookie
   */
  async logout() {
    const response = await api.post('/auth/logout');
    return response;
  },

  /**
   * Get current authenticated user profile
   * Authenticates via HttpOnly cookie sent automatically by browser
   */
  async getMe() {
    const response = await api.get('/auth/me');
    return response;
  },
};

export default authService;
