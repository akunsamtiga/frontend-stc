import api from './api';
import { BinaryOrder } from '../types';

export const ordersService = {
  async createOrder(data: {
    asset_id: string;
    direction: 'CALL' | 'PUT';
    amount: number;
    duration: number;
  }) {
    const response = await api.post('/binary-orders', data);
    return response.data;
  },

  async getOrders(status?: string, page: number = 1, limit: number = 20) {
    const response = await api.get('/binary-orders', {
      params: { status, page, limit },
    });
    return response.data;
  },

  async getOrderById(id: string): Promise<BinaryOrder> {
    const response = await api.get(`/binary-orders/${id}`);
    return response.data;
  },
};
