import React, { useEffect, useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { userService } from '../../services/userService';
import { balanceService } from '../../services/balanceService';
import { UserProfile } from '../../types';
import { formatCurrency, formatDate } from '../../utils/format';
import { Wallet, TrendingUp, TrendingDown, Activity, Plus, Minus, Eye, BarChart3, Clock, Target } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export const DashboardPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const data = await userService.getProfile();
      setProfile(data);
    } catch (error) {
      console.error('Failed to load profile', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeposit = async () => {
    try {
      await balanceService.createTransaction('deposit', Number(amount), description);
      setShowDepositModal(false);
      setAmount('');
      setDescription('');
      loadProfile();
    } catch (error) {
      console.error('Deposit failed', error);
    }
  };

  const handleWithdraw = async () => {
    try {
      await balanceService.createTransaction('withdrawal', Number(amount), description);
      setShowWithdrawModal(false);
      setAmount('');
      setDescription('');
      loadProfile();
    } catch (error) {
      console.error('Withdrawal failed', error);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent-500"></div>
        </div>
      </Layout>
    );
  }

  if (!profile) {
    return <Layout><div>Failed to load profile</div></Layout>;
  }

  // Chart data
  const chartData = profile.balanceHistory.slice(0, 20).reverse().map((b, i) => ({
    time: i,
    balance: profile.balanceHistory.slice(0, i + 1).reduce((sum, t) => {
      if (t.type === 'deposit' || t.type === 'win') return sum + t.amount;
      if (t.type === 'withdrawal' || t.type === 'lose') return sum - t.amount;
      return sum;
    }, 0),
  }));

  // Win/Loss Pie Chart Data
  const pieData = [
    { name: 'Won', value: profile.statistics.wonOrders, color: '#00C896' },
    { name: 'Lost', value: profile.statistics.lostOrders, color: '#FF4976' },
  ];

  // Calculate P&L
  const totalProfit = profile.balanceHistory
    .filter(b => b.type === 'win')
    .reduce((sum, b) => sum + b.amount, 0);
  const totalLoss = profile.balanceHistory
    .filter(b => b.type === 'lose')
    .reduce((sum, b) => sum + b.amount, 0);
  const netPL = totalProfit - totalLoss;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Top Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Balance Card */}
          <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg p-6 shadow-xl shadow-accent-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Wallet size={18} className="text-white/80" />
                <p className="text-xs font-medium text-white/80 uppercase tracking-wider">Total Balance</p>
              </div>
              <p className="text-3xl font-bold mono text-white mb-1">{formatCurrency(profile.balance)}</p>
              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={() => setShowDepositModal(true)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-semibold text-white transition-all"
                >
                  <Plus size={14} /> Deposit
                </button>
                <button
                  onClick={() => setShowWithdrawModal(true)}
                  className="flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold text-white transition-all"
                >
                  <Minus size={14} /> Withdraw
                </button>
              </div>
            </div>
          </div>

          {/* Net P&L Card */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 size={18} className="text-neutral-400" />
              <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Net P&L</p>
            </div>
            <p className={`text-3xl font-bold mono ${netPL >= 0 ? 'text-success-500' : 'text-danger-500'}`}>
              {netPL >= 0 ? '+' : ''}{formatCurrency(netPL)}
            </p>
            <p className="text-xs text-neutral-500 mt-2">All-time profit/loss</p>
          </div>

          {/* Total Orders Card */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-2">
              <Activity size={18} className="text-neutral-400" />
              <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Total Orders</p>
            </div>
            <p className="text-3xl font-bold mono text-neutral-100">{profile.statistics.totalOrders}</p>
            <p className="text-xs text-neutral-500 mt-2">
              {profile.statistics.activeOrders} active
            </p>
          </div>

          {/* Win Rate Card */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-2">
              <Target size={18} className="text-neutral-400" />
              <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Win Rate</p>
            </div>
            <p className="text-3xl font-bold mono text-success-500">{profile.statistics.winRate}%</p>
            <div className="flex items-center gap-3 mt-2 text-xs">
              <span className="text-success-500">{profile.statistics.wonOrders} Won</span>
              <span className="text-neutral-600">•</span>
              <span className="text-danger-500">{profile.statistics.lostOrders} Lost</span>
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Balance History Chart */}
          <div className="lg:col-span-2 bg-dark-card border border-dark-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-neutral-100">Balance History</h3>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent-500"></div>
                <span className="text-xs text-neutral-400">Last 20 transactions</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00B8FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00B8FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E2A4A" />
                <XAxis dataKey="time" stroke="#4B5668" hide />
                <YAxis stroke="#4B5668" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#161D3A',
                    border: '1px solid #1E2A4A',
                    borderRadius: '8px',
                    color: '#F1F3F7',
                  }}
                  formatter={(value: number) => [formatCurrency(value), 'Balance']}
                  labelFormatter={() => ''}
                />
                <Area 
                  type="monotone" 
                  dataKey="balance" 
                  stroke="#00B8FF" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorBalance)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Win/Loss Distribution */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-6">
            <h3 className="text-lg font-semibold text-neutral-100 mb-6">Win/Loss Distribution</h3>
            {profile.statistics.totalOrders > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-success-500"></div>
                      <span className="text-sm text-neutral-300">Won Orders</span>
                    </div>
                    <span className="text-sm font-semibold mono text-neutral-100">{profile.statistics.wonOrders}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-danger-500"></div>
                      <span className="text-sm text-neutral-300">Lost Orders</span>
                    </div>
                    <span className="text-sm font-semibold mono text-neutral-100">{profile.statistics.lostOrders}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center h-full text-neutral-500">
                <p className="text-sm">No orders yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Orders Table */}
        <div className="bg-dark-card border border-dark-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-neutral-100">Recent Orders</h3>
            <button className="text-xs text-accent-500 hover:text-accent-400 font-medium">
              View All →
            </button>
          </div>

          {profile.recentOrders.length === 0 ? (
            <div className="text-center py-12">
              <Clock size={48} className="mx-auto text-neutral-600 mb-3" />
              <p className="text-neutral-400">No orders yet</p>
              <p className="text-sm text-neutral-500 mt-1">Start trading to see your orders here</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-dark-border">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Asset</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Type</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Amount</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Entry</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Exit</th>
                    <th className="text-left py-3 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">Status</th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-neutral-400 uppercase tracking-wider">P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {profile.recentOrders.map((order) => (
                    <tr key={order.id} className="border-b border-dark-border/50 table-row-hover">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-sm text-neutral-200">{order.asset_name}</span>
                      </td>
                      <td className="py-4 px-4">
                        <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-semibold ${
                          order.direction === 'CALL'
                            ? 'bg-success-500/10 text-success-500'
                            : 'bg-danger-500/10 text-danger-500'
                        }`}>
                          {order.direction === 'CALL' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                          {order.direction}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm text-neutral-300">{formatCurrency(order.amount)}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm text-neutral-300">{formatCurrency(order.entry_price)}</span>
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm text-neutral-300">
                          {order.exit_price ? formatCurrency(order.exit_price) : '-'}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          order.status === 'WON'
                            ? 'bg-success-500/10 text-success-500'
                            : order.status === 'LOST'
                            ? 'bg-danger-500/10 text-danger-500'
                            : order.status === 'ACTIVE'
                            ? 'bg-accent-500/10 text-accent-500'
                            : 'bg-neutral-700/50 text-neutral-400'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-right">
                        {order.profit ? (
                          <span className={`font-mono text-sm font-semibold ${
                            order.profit > 0 ? 'text-success-500' : 'text-danger-500'
                          }`}>
                            {order.profit > 0 ? '+' : ''}{formatCurrency(order.profit)}
                          </span>
                        ) : (
                          <span className="text-neutral-600">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Modals */}
        <Modal
          isOpen={showDepositModal}
          onClose={() => setShowDepositModal(false)}
          title="Deposit Funds"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-2">
                Amount
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-lg font-mono text-neutral-100 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-2">
                Description (Optional)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter description"
                className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-2 text-sm text-neutral-100 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
            </div>
            <button
              onClick={handleDeposit}
              className="w-full py-3 bg-success-500 hover:bg-success-600 text-white font-semibold rounded-lg transition-colors"
            >
              Deposit
            </button>
          </div>
        </Modal>

        <Modal
          isOpen={showWithdrawModal}
          onClose={() => setShowWithdrawModal(false)}
          title="Withdraw Funds"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-2">
                Amount
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-lg font-mono text-neutral-100 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-2">
                Description (Optional)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter description"
                className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-2 text-sm text-neutral-100 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500"
              />
            </div>
            <button
              onClick={handleWithdraw}
              className="w-full py-3 bg-danger-500 hover:bg-danger-600 text-white font-semibold rounded-lg transition-colors"
            >
              Withdraw
            </button>
          </div>
        </Modal>
      </div>
    </Layout>
  );
};