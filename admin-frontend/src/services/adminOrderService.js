import api from './api';

export const adminOrderService = {
  async getOrders(params = {}) {
    const res = await api.get('/admin/orders', { params });
    return res;
  },

  async getOrderById(id) {
    const res = await api.get(`/admin/orders/${id}`);
    return res;
  },

  async createOrder(payload) {
    const res = await api.post('/admin/orders', payload);
    return res;
  },

  async updateOrderStatus(id, payload) {
    const res = await api.patch(`/admin/orders/${id}/status`, payload);
    return res;
  },

  async updateTracking(id, payload) {
    const res = await api.patch(`/admin/orders/${id}/tracking`, payload);
    return res;
  }
};

export default adminOrderService;
