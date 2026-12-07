import api from './api';

/**
 * Dashboard Service for Admin Portal
 * Fetches real aggregate metrics and recent records from /api/admin/dashboard
 */
export const dashboardService = {
  /**
   * Get dashboard summary and recent activity
   * Uses HttpOnly cookie authentication (withCredentials: true)
   */
  async getDashboard() {
    const response = await api.get('/admin/dashboard');
    return response;
  }
};

export default dashboardService;
