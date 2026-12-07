import api from './api';

export const adminSettingsService = {
  async getSettings() {
    const res = await api.get('/admin/settings');
    return res;
  },

  async updateSettings(settings) {
    const res = await api.put('/admin/settings', { settings });
    return res;
  },

  async getCmsSections() {
    const res = await api.get('/admin/settings/cms');
    return res;
  },

  async updateCmsSection(section, data) {
    const res = await api.put(`/admin/settings/cms/${section}`, data);
    return res;
  }
};

export default adminSettingsService;
