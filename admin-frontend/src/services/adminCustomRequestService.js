import api from './api';

export const adminCustomRequestService = {
  async getCustomRequests(params = {}) {
    const res = await api.get('/admin/custom-requests', { params });
    return res;
  },

  async getCustomRequestById(id) {
    const res = await api.get(`/admin/custom-requests/${id}`);
    return res;
  },

  async updateRequestStatus(id, { status, internal_notes, quote_amount, estimated_delivery }) {
    const res = await api.patch(`/admin/custom-requests/${id}/status`, {
      status,
      internal_notes,
      quote_amount,
      estimated_delivery
    });
    return res;
  },

  async addInternalNote(id, note) {
    const res = await api.post(`/admin/custom-requests/${id}/notes`, { note });
    return res;
  }
};

export default adminCustomRequestService;
