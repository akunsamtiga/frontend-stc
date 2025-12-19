import api from './api';
import { Asset, PriceData } from '../types';

export const assetsService = {
  async getAllAssets(activeOnly: boolean = true): Promise<{ assets: Asset[] }> {
    const response = await api.get('/assets', { params: { activeOnly } });
    return response.data;
  },

  async getAssetById(id: string): Promise<Asset> {
    const response = await api.get(`/assets/${id}`);
    return response.data;
  },

  async getCurrentPrice(id: string): Promise<{ asset: any; price: number; timestamp: number; datetime: string }> {
    const response = await api.get(`/assets/${id}/price`);
    return response.data;
  },

  async createAsset(data: any) {
    const response = await api.post('/assets', data);
    return response.data;
  },

  async updateAsset(id: string, data: any) {
    const response = await api.put(`/assets/${id}`, data);
    return response.data;
  },

  async deleteAsset(id: string) {
    const response = await api.delete(`/assets/${id}`);
    return response.data;
  },
};
