import api from './api';

export const balanceService = {
  async createTransaction(type: string, amount: number, description?: string) {
    const response = await api.post('/balance', { type, amount, description });
    return response.data;
  },

  async getCurrentBalance() {
    const response = await api.get('/balance/current');
    return response.data;
  },

  async getHistory(page: number = 1, limit: number = 20) {
    const response = await api.get('/balance', { params: { page, limit } });
    return response.data;
  },
};
