import React, { useEffect, useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { ordersService } from '../../services/ordersService';
import { BinaryOrder } from '../../types';
import { formatCurrency, formatDate, formatDuration } from '../../utils/format';
import { TrendingUp, TrendingDown, Clock, Filter, RefreshCw } from 'lucide-react';

export const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<BinaryOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>('');
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadOrders();
  }, [statusFilter]);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await ordersService.getOrders(statusFilter || undefined);
      setOrders(data.orders);
    } catch (error) {
      console.error('Failed to load orders', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadOrders();
    setRefreshing(false);
  };

  const filterOptions = [
    { value: '', label: 'All Orders', count: orders.length },
    { value: 'ACTIVE', label: 'Active', count: orders.filter(o => o.status === 'ACTIVE').length },
    { value: 'WON', label: 'Won', count: orders.filter(o => o.status === 'WON').length },
    { value: 'LOST', label: 'Lost', count: orders.filter(o => o.status === 'LOST').length },
  ];

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-neutral-100">Order History</h1>
            <p className="text-sm text-neutral-400 mt-1">Track and manage your trading orders</p>
          </div>
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="flex items-center gap-2 px-4 py-2 bg-dark-card border border-dark-border hover:border-accent-500/30 rounded-lg text-sm font-medium text-neutral-300 transition-all"
          >
            <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setStatusFilter(option.value)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                statusFilter === option.value
                  ? 'bg-accent-500 text-white shadow-lg shadow-accent-500/30'
                  : 'bg-dark-card border border-dark-border text-neutral-400 hover:border-accent-500/30 hover:text-neutral-200'
              }`}
            >
              <span className="font-semibold text-sm">{option.label}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                statusFilter === option.value
                  ? 'bg-white/20'
                  : 'bg-dark-surface'
              }`}>
                {option.count}
              </span>
            </button>
          ))}
        </div>

        {/* Orders Table */}
        {loading ? (
          <div className="flex items-center justify-center h-64 bg-dark-card border border-dark-border rounded-lg">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-500"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-dark-card border border-dark-border rounded-lg p-12">
            <div className="text-center">
              <Clock size={64} className="mx-auto text-neutral-600 mb-4" />
              <p className="text-xl text-neutral-300 font-semibold">No orders found</p>
              <p className="text-sm text-neutral-500 mt-2">
                {statusFilter ? `No ${statusFilter.toLowerCase()} orders to display` : 'Start trading to see your orders here'}
              </p>
            </div>
          </div>
        ) : (
          <div className="bg-dark-card border border-dark-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-dark-border bg-dark-surface">
                    <th className="text-left py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Asset</th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Type</th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Amount</th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Duration</th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Entry</th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Exit</th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Status</th>
                    <th className="text-right py-4 px-6 text-xs font-semibold text-neutral-400 uppercase tracking-wider">P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id} className="border-b border-dark-border/50 table-row-hover">
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-semibold text-sm text-neutral-200">{order.asset_name}</p>
                          <p className="text-xs text-neutral-500 mono">{formatDate(order.entry_time)}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold text-xs ${
                          order.direction === 'CALL'
                            ? 'bg-success-500/10 text-success-500 border border-success-500/20'
                            : 'bg-danger-500/10 text-danger-500 border border-danger-500/20'
                        }`}>
                          {order.direction === 'CALL' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                          {order.direction}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-mono text-sm text-neutral-300 font-semibold">
                          {formatCurrency(order.amount)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-neutral-400">
                          {formatDuration(order.duration)}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-mono text-sm text-neutral-300">{formatCurrency(order.entry_price)}</p>
                          <p className="text-xs text-neutral-500">{formatDate(order.entry_time).split(',')[1]}</p>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        {order.exit_price ? (
                          <div>
                            <p className="font-mono text-sm text-neutral-300">{formatCurrency(order.exit_price)}</p>
                            {order.exit_time && (
                              <p className="text-xs text-neutral-500">{formatDate(order.exit_time).split(',')[1]}</p>
                            )}
                          </div>
                        ) : (
                          <span className="text-sm text-neutral-600">Pending</span>
                        )}
                      </td>
                      <td className="py-4 px-6">
                        <span className={`inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold ${
                          order.status === 'WON'
                            ? 'bg-success-500/10 text-success-500 border border-success-500/20'
                            : order.status === 'LOST'
                            ? 'bg-danger-500/10 text-danger-500 border border-danger-500/20'
                            : order.status === 'ACTIVE'
                            ? 'bg-accent-500/10 text-accent-500 border border-accent-500/20'
                            : 'bg-neutral-700/50 text-neutral-400 border border-neutral-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right">
                        {order.profit !== null ? (
                          <div>
                            <p className={`font-mono text-sm font-bold ${
                              order.profit > 0 ? 'text-success-500' : 'text-danger-500'
                            }`}>
                              {order.profit > 0 ? '+' : ''}{formatCurrency(order.profit)}
                            </p>
                            <p className={`text-xs ${
                              order.profit > 0 ? 'text-success-500/70' : 'text-danger-500/70'
                            }`}>
                              {order.profit > 0 ? '+' : ''}{((order.profit / order.amount) * 100).toFixed(2)}%
                            </p>
                          </div>
                        ) : (
                          <span className="text-neutral-600">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Summary Stats */}
        {orders.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <p className="text-xs text-neutral-500 uppercase tracking-wider mb-2">Total Orders</p>
              <p className="text-2xl font-bold mono text-neutral-100">{orders.length}</p>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <p className="text-xs text-neutral-500 uppercase tracking-wider mb-2">Won Orders</p>
              <p className="text-2xl font-bold mono text-success-500">
                {orders.filter(o => o.status === 'WON').length}
              </p>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <p className="text-xs text-neutral-500 uppercase tracking-wider mb-2">Lost Orders</p>
              <p className="text-2xl font-bold mono text-danger-500">
                {orders.filter(o => o.status === 'LOST').length}
              </p>
            </div>
            <div className="bg-dark-card border border-dark-border rounded-lg p-4">
              <p className="text-xs text-neutral-500 uppercase tracking-wider mb-2">Total P&L</p>
              <p className={`text-2xl font-bold mono ${
                orders.reduce((sum, o) => sum + (o.profit || 0), 0) >= 0
                  ? 'text-success-500'
                  : 'text-danger-500'
              }`}>
                {formatCurrency(orders.reduce((sum, o) => sum + (o.profit || 0), 0))}
              </p>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
};