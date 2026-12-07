import api from './api';

export const adminProductService = {
  async getProducts(params = {}) {
    const res = await api.get('/admin/products', { params });
    return res;
  },

  async getProductById(id) {
    const res = await api.get(`/admin/products/${id}`);
    return res;
  },

  async createProduct(payload) {
    const res = await api.post('/admin/products', payload);
    return res;
  },

  async updateProduct(id, payload) {
    const res = await api.put(`/admin/products/${id}`, payload);
    return res;
  },

  async deleteProduct(id) {
    const res = await api.delete(`/admin/products/${id}`);
    return res;
  },

  async togglePublish(id) {
    const res = await api.patch(`/admin/products/${id}/toggle-publish`);
    return res;
  },

  async toggleFeatured(id) {
    const res = await api.patch(`/admin/products/${id}/toggle-featured`);
    return res;
  },

  async uploadImage(formData) {
    const res = await api.post('/admin/products/upload-image', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res;
  },

  async getCategories() {
    const res = await api.get('/admin/products/categories');
    return res;
  },

  async createCategory(payload) {
    const res = await api.post('/admin/products/categories', payload);
    return res;
  },

  async updateCategory(id, payload) {
    const res = await api.put(`/admin/products/categories/${id}`, payload);
    return res;
  },

  async deleteCategory(id) {
    const res = await api.delete(`/admin/products/categories/${id}`);
    return res;
  }
};

export default adminProductService;
