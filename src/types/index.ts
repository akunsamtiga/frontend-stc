export interface User {
  id: string;
  email: string;
  role: 'super_admin' | 'admin' | 'user';
  isActive: boolean;
  createdAt: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface Asset {
  id: string;
  name: string;
  symbol: string;
  profitRate: number;
  isActive: boolean;
  dataSource: string;
  description?: string;
  createdAt: string;
}

export interface Balance {
  id: string;
  user_id: string;
  type: 'deposit' | 'withdrawal' | 'win' | 'lose';
  amount: number;
  description?: string;
  createdAt: string;
}

export interface BinaryOrder {
  id: string;
  user_id: string;
  asset_id: string;
  asset_name: string;
  direction: 'CALL' | 'PUT';
  amount: number;
  duration: number;
  entry_price: number;
  entry_time: string;
  exit_price: number | null;
  exit_time: string | null;
  status: 'PENDING' | 'ACTIVE' | 'WON' | 'LOST' | 'EXPIRED';
  profit: number | null;
  profitRate: number;
  createdAt: string;
}

export interface PriceData {
  price: number;
  timestamp: number;
  datetime: string;
}

export interface UserProfile {
  user: User;
  balance: number;
  balanceHistory: Balance[];
  recentOrders: BinaryOrder[];
  statistics: {
    totalOrders: number;
    activeOrders: number;
    wonOrders: number;
    lostOrders: number;
    winRate: number;
  };
}
