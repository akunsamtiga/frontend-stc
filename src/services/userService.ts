import api from './api';
import { UserProfile } from '../types';

export const userService = {
  async getProfile(): Promise<UserProfile> {
    const response = await api.get('/user/profile');
    return response.data;
  },
};
