import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { TrendingUp, LogOut, User, Settings, LayoutDashboard, BarChart3, ListOrdered } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-dark-surface border-b border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 bg-gradient-to-br from-accent-500 to-accent-600 rounded-lg flex items-center justify-center shadow-lg shadow-accent-500/30 group-hover:shadow-accent-500/50 transition-shadow">
                <TrendingUp className="text-white" size={24} />
              </div>
              <div>
                <span className="text-xl font-bold text-neutral-100">TradePro</span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-success-500 dot-blink"></div>
                  <span className="text-2xs text-neutral-500 uppercase tracking-wider">Live</span>
                </div>
              </div>
            </Link>
          </div>

          <div className="flex items-center space-x-1">
            <Link 
              to="/dashboard" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/dashboard')
                  ? 'bg-dark-hover text-accent-500 font-semibold'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-dark-hover'
              }`}
            >
              <LayoutDashboard size={18} />
              <span className="text-sm">Dashboard</span>
            </Link>
            
            <Link 
              to="/trading" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/trading')
                  ? 'bg-dark-hover text-accent-500 font-semibold'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-dark-hover'
              }`}
            >
              <BarChart3 size={18} />
              <span className="text-sm">Trading</span>
            </Link>
            
            <Link 
              to="/orders" 
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                isActive('/orders')
                  ? 'bg-dark-hover text-accent-500 font-semibold'
                  : 'text-neutral-400 hover:text-neutral-200 hover:bg-dark-hover'
              }`}
            >
              <ListOrdered size={18} />
              <span className="text-sm">Orders</span>
            </Link>
            
            {isAdmin && (
              <Link 
                to="/admin" 
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                  isActive('/admin')
                    ? 'bg-dark-hover text-accent-500 font-semibold'
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-dark-hover'
                }`}
              >
                <Settings size={18} />
                <span className="text-sm">Admin</span>
              </Link>
            )}

            <div className="ml-4 pl-4 border-l border-dark-border flex items-center space-x-3">
              <div className="flex items-center space-x-2 px-3 py-2 bg-dark-card rounded-lg border border-dark-border">
                <User size={16} className="text-neutral-400" />
                <span className="text-sm font-medium text-neutral-300 max-w-[150px] truncate">
                  {user?.email}
                </span>
              </div>
              
              <button
                onClick={handleLogout}
                className="p-2 text-neutral-400 hover:text-danger-500 hover:bg-dark-hover rounded-lg transition-all"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};