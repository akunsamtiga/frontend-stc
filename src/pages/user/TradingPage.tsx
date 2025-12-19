import React, { useEffect, useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Button } from '../../components/common/Button';
import { assetsService } from '../../services/assetsService';
import { ordersService } from '../../services/ordersService';
import { balanceService } from '../../services/balanceService';
import { Asset } from '../../types';
import { formatCurrency } from '../../utils/format';
import { TrendingUp, TrendingDown, Activity, DollarSign, Clock, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const DURATIONS = [
  { value: 1, label: '1m' },
  { value: 5, label: '5m' },
  { value: 15, label: '15m' },
  { value: 30, label: '30m' },
  { value: 60, label: '1h' },
];

export const TradingPage: React.FC = () => {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [currentPrice, setCurrentPrice] = useState<number | null>(null);
  const [priceHistory, setPriceHistory] = useState<any[]>([]);
  const [balance, setBalance] = useState<number>(0);
  const [amount, setAmount] = useState('');
  const [duration, setDuration] = useState(5);
  const [direction, setDirection] = useState<'CALL' | 'PUT'>('CALL');
  const [loading, setLoading] = useState(false);
  const [lastPrice, setLastPrice] = useState<number | null>(null);

  useEffect(() => {
    loadAssets();
    loadBalance();
  }, []);

  useEffect(() => {
    if (selectedAsset) {
      loadPrice();
      const interval = setInterval(() => {
        loadPrice();
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [selectedAsset]);

  const loadAssets = async () => {
    try {
      const data = await assetsService.getAllAssets(true);
      setAssets(data.assets);
      if (data.assets.length > 0) {
        setSelectedAsset(data.assets[0]);
      }
    } catch (error) {
      console.error('Failed to load assets', error);
    }
  };

  const loadBalance = async () => {
    try {
      const data = await balanceService.getCurrentBalance();
      setBalance(data.balance);
    } catch (error) {
      console.error('Failed to load balance', error);
    }
  };

  const loadPrice = async () => {
    if (!selectedAsset) return;
    try {
      const data = await assetsService.getCurrentPrice(selectedAsset.id);
      setLastPrice(currentPrice);
      setCurrentPrice(data.price);
      
      // Add to price history
      setPriceHistory(prev => {
        const newHistory = [...prev, { time: Date.now(), price: data.price }].slice(-50);
        return newHistory;
      });
    } catch (error) {
      console.error('Failed to load price', error);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAsset || !amount) return;
    
    setLoading(true);
    try {
      await ordersService.createOrder({
        asset_id: selectedAsset.id,
        direction,
        amount: Number(amount),
        duration,
      });
      alert('Order placed successfully!');
      setAmount('');
      loadBalance();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const potentialProfit = selectedAsset && amount
    ? (Number(amount) * selectedAsset.profitRate) / 100
    : 0;

  const priceChange = lastPrice && currentPrice ? currentPrice - lastPrice : 0;
  const priceChangePercent = lastPrice ? (priceChange / lastPrice) * 100 : 0;

  const quickAmounts = [50000, 100000, 250000, 500000];

  return (
    <Layout>
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left Sidebar - Market Watch */}
        <div className="xl:col-span-3 space-y-4">
          {/* Market Overview */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider">Markets</h3>
              <Activity size={16} className="text-accent-500" />
            </div>
            <div className="space-y-2">
              {assets.map((asset) => (
                <button
                  key={asset.id}
                  onClick={() => setSelectedAsset(asset)}
                  className={`w-full p-3 rounded-lg transition-all duration-200 text-left ${
                    selectedAsset?.id === asset.id
                      ? 'bg-dark-hover border border-accent-500/30 shadow-lg shadow-accent-500/10'
                      : 'bg-dark-surface border border-transparent hover:border-dark-border hover:bg-dark-hover'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-sm text-neutral-100">{asset.symbol}</p>
                      <p className="text-2xs text-neutral-400">{asset.name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-mono text-success-500">+{asset.profitRate}%</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Account Balance */}
          <div className="bg-gradient-to-br from-accent-500/10 to-accent-600/5 border border-accent-500/20 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign size={16} className="text-accent-500" />
              <p className="text-xs font-medium text-neutral-400 uppercase tracking-wider">Balance</p>
            </div>
            <p className="text-2xl font-bold mono text-neutral-50">{formatCurrency(balance)}</p>
            <p className="text-xs text-neutral-400 mt-1">Available for trading</p>
          </div>
        </div>

        {/* Main Trading Area */}
        <div className="xl:col-span-6 space-y-4">
          {/* Price Chart */}
          {selectedAsset && (
            <div className="bg-dark-card border border-dark-border rounded-lg p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h2 className="text-2xl font-bold text-neutral-50">{selectedAsset.symbol}</h2>
                    <span className="text-xs px-2 py-1 rounded bg-dark-surface text-neutral-400 border border-dark-border">
                      {selectedAsset.name}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-3">
                    <p className="text-4xl font-bold mono text-neutral-50">
                      {currentPrice ? formatCurrency(currentPrice) : '---'}
                    </p>
                    {priceChange !== 0 && (
                      <span className={`text-sm font-semibold flex items-center gap-1 ${
                        priceChange > 0 ? 'text-success-500' : 'text-danger-500'
                      }`}>
                        {priceChange > 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                        {Math.abs(priceChangePercent).toFixed(2)}%
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-success-500 dot-blink"></div>
                  <span className="text-xs text-neutral-400">Live</span>
                </div>
              </div>

              {/* Chart */}
              {priceHistory.length > 2 && (
                <div className="h-64 -mx-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={priceHistory}>
                      <XAxis 
                        dataKey="time" 
                        hide 
                      />
                      <YAxis 
                        domain={['dataMin - 1000', 'dataMax + 1000']} 
                        hide 
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#161D3A',
                          border: '1px solid #1E2A4A',
                          borderRadius: '8px',
                          color: '#F1F3F7',
                        }}
                        formatter={(value: number) => [formatCurrency(value), 'Price']}
                        labelFormatter={() => ''}
                      />
                      <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#00B8FF"
                        strokeWidth={2}
                        dot={false}
                        isAnimationActive={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              )}

              {/* Trading Stats */}
              <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-dark-border">
                <div>
                  <p className="text-2xs text-neutral-500 uppercase tracking-wider mb-1">Profit Rate</p>
                  <p className="text-lg font-bold mono text-success-500">+{selectedAsset.profitRate}%</p>
                </div>
                <div>
                  <p className="text-2xs text-neutral-500 uppercase tracking-wider mb-1">24h Volume</p>
                  <p className="text-lg font-bold mono text-neutral-300">$2.4M</p>
                </div>
                <div>
                  <p className="text-2xs text-neutral-500 uppercase tracking-wider mb-1">Traders</p>
                  <p className="text-lg font-bold mono text-neutral-300">1,247</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar - Order Panel */}
        <div className="xl:col-span-3 space-y-4">
          {/* Direction Selection */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <h3 className="text-sm font-semibold text-neutral-300 uppercase tracking-wider mb-4">Position</h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setDirection('CALL')}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  direction === 'CALL'
                    ? 'border-success-500 bg-success-500/10'
                    : 'border-dark-border hover:border-success-500/30 bg-dark-surface'
                }`}
              >
                <TrendingUp size={24} className={`mx-auto mb-2 ${
                  direction === 'CALL' ? 'text-success-500' : 'text-neutral-400'
                }`} />
                <p className={`font-bold text-sm ${
                  direction === 'CALL' ? 'text-success-500' : 'text-neutral-400'
                }`}>CALL</p>
                <p className="text-2xs text-neutral-500 mt-1">Price Up</p>
              </button>

              <button
                onClick={() => setDirection('PUT')}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  direction === 'PUT'
                    ? 'border-danger-500 bg-danger-500/10'
                    : 'border-dark-border hover:border-danger-500/30 bg-dark-surface'
                }`}
              >
                <TrendingDown size={24} className={`mx-auto mb-2 ${
                  direction === 'PUT' ? 'text-danger-500' : 'text-neutral-400'
                }`} />
                <p className={`font-bold text-sm ${
                  direction === 'PUT' ? 'text-danger-500' : 'text-neutral-400'
                }`}>PUT</p>
                <p className="text-2xs text-neutral-500 mt-1">Price Down</p>
              </button>
            </div>
          </div>

          {/* Amount Input */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <label className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-3">
              Investment Amount
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="w-full bg-dark-surface border border-dark-border rounded-lg px-4 py-3 text-xl font-bold mono text-neutral-100 focus:outline-none focus:border-accent-500 focus:ring-1 focus:ring-accent-500 transition-all"
            />
            
            {/* Quick amounts */}
            <div className="grid grid-cols-4 gap-2 mt-3">
              {quickAmounts.map((qa) => (
                <button
                  key={qa}
                  onClick={() => setAmount(qa.toString())}
                  className="px-2 py-1.5 text-2xs font-medium bg-dark-surface hover:bg-dark-hover border border-dark-border rounded transition-colors text-neutral-300"
                >
                  {qa >= 1000000 ? `${qa/1000000}M` : `${qa/1000}K`}
                </button>
              ))}
            </div>
          </div>

          {/* Duration */}
          <div className="bg-dark-card border border-dark-border rounded-lg p-4">
            <label className="block text-xs font-medium text-neutral-400 uppercase tracking-wider mb-3">
              Duration
            </label>
            <div className="grid grid-cols-5 gap-2">
              {DURATIONS.map((d) => (
                <button
                  key={d.value}
                  onClick={() => setDuration(d.value)}
                  className={`px-3 py-2 text-sm font-semibold rounded-lg border transition-all ${
                    duration === d.value
                      ? 'border-accent-500 bg-accent-500/10 text-accent-500'
                      : 'border-dark-border bg-dark-surface text-neutral-400 hover:border-neutral-600'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Trade Summary */}
          {amount && (
            <div className="bg-dark-surface border border-dark-border rounded-lg p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">Investment</span>
                <span className="font-semibold mono text-neutral-200">{formatCurrency(Number(amount))}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-neutral-400">Profit ({selectedAsset?.profitRate}%)</span>
                <span className="font-semibold mono text-success-500">+{formatCurrency(potentialProfit)}</span>
              </div>
              <div className="pt-3 border-t border-dark-border flex justify-between">
                <span className="text-sm font-medium text-neutral-300">Potential Return</span>
                <span className="text-lg font-bold mono text-neutral-50">
                  {formatCurrency(Number(amount) + potentialProfit)}
                </span>
              </div>
            </div>
          )}

          {/* Place Order Button */}
          <button
            onClick={handlePlaceOrder}
            disabled={loading || !amount || Number(amount) <= 0 || Number(amount) > balance}
            className={`w-full py-4 rounded-lg font-bold text-lg transition-all duration-200 ${
              direction === 'CALL'
                ? 'bg-success-500 hover:bg-success-600 text-white shadow-lg shadow-success-500/30'
                : 'bg-danger-500 hover:bg-danger-600 text-white shadow-lg shadow-danger-500/30'
            } disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none`}
          >
            {loading ? 'Placing Order...' : `Place ${direction} Order`}
          </button>
        </div>
      </div>
    </Layout>
  );
};