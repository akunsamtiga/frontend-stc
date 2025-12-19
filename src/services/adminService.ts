import api from './api';

export const adminService = {
  async getAllUsers(page: number = 1, limit: number = 50) {
    const response = await api.get('/admin/users', { params: { page, limit } });
    return response.data;
  },

  async createUser(data: { email: string; password: string; role: string }) {
    const response = await api.post('/admin/users', data);
    return response.data;
  },

  async updateUser(id: string, data: any) {
    const response = await api.put(`/admin/users/${id}`, data);
    return response.data;
  },

  async deleteUser(id: string) {
    const response = await api.delete(`/admin/users/${id}`);
    return response.data;
  },
};
