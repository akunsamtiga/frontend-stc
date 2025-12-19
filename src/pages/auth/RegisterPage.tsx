import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { TrendingUp, Mail, Lock, ArrowRight, CheckCircle } from 'lucide-react';

export const RegisterPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setLoading(true);

    try {
      await register(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const passwordStrength = password.length >= 8;

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4 grid-pattern">
      <div className="absolute inset-0 bg-gradient-to-br from-accent-500/5 via-transparent to-transparent"></div>
      
      <div className="relative max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-2xl shadow-2xl shadow-accent-500/30 mb-4">
            <TrendingUp className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-bold text-neutral-100 mb-2">TradePro</h1>
          <p className="text-neutral-400">Professional Trading Platform</p>
        </div>

        {/* Register Card */}
        <div className="bg-dark-card border border-dark-border rounded-2xl shadow-2xl p-8">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-neutral-100 mb-2">Create Account</h2>
            <p className="text-sm text-neutral-400">Start your trading journey today</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-danger-500/10 border border-danger-500/20 rounded-lg">
              <p className="text-sm text-danger-500">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-dark-surface border border-dark-border rounded-lg pl-12 pr-4 py-3 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-dark-surface border border-dark-border rounded-lg pl-12 pr-4 py-3 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 transition-all"
                />
              </div>
              {password && (
                <div className="mt-2 flex items-center gap-2">
                  <div className={`h-1 flex-1 rounded-full ${
                    passwordStrength ? 'bg-success-500' : 'bg-danger-500'
                  }`}></div>
                  <span className={`text-xs font-medium ${
                    passwordStrength ? 'text-success-500' : 'text-danger-500'
                  }`}>
                    {passwordStrength ? 'Strong' : 'Weak'}
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-dark-surface border border-dark-border rounded-lg pl-12 pr-4 py-3 text-neutral-100 placeholder-neutral-600 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 transition-all"
                />
              </div>
            </div>

            <div className="bg-dark-surface border border-dark-border rounded-lg p-4">
              <p className="text-xs font-semibold text-neutral-300 mb-2">Account Benefits:</p>
              <ul className="space-y-2">
                {[
                  'Real-time market data',
                  'Advanced trading tools',
                  'Secure transactions',
                  '24/7 support'
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-2 text-xs text-neutral-400">
                    <CheckCircle size={14} className="text-success-500" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-accent-500 to-accent-600 hover:from-accent-600 hover:to-accent-700 text-white font-bold py-3.5 rounded-lg transition-all duration-200 shadow-lg shadow-accent-500/30 hover:shadow-accent-500/50 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
              {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-dark-border text-center">
            <p className="text-sm text-neutral-400">
              Already have an account?{' '}
              <Link to="/login" className="text-accent-500 hover:text-accent-400 font-semibold transition-colors">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Security Note */}
        <div className="mt-6 text-center">
          <p className="text-xs text-neutral-600">
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};