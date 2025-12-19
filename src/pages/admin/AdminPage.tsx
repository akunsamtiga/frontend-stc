import React, { useEffect, useState } from 'react';
import { Layout } from '../../components/layout/Layout';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Modal } from '../../components/common/Modal';
import { Input } from '../../components/common/Input';
import { Select } from '../../components/common/Select';
import { adminService } from '../../services/adminService';
import { assetsService } from '../../services/assetsService';
import { User, Asset } from '../../types';
import { formatDate } from '../../utils/format';
import { Users, Package, Plus, Trash2, Edit } from 'lucide-react';

export const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'users' | 'assets'>('users');
  const [users, setUsers] = useState<User[]>([]);
  const [assets, setAssets] = useState<Asset[]>([]);
  const [showUserModal, setShowUserModal] = useState(false);
  const [showAssetModal, setShowAssetModal] = useState(false);
  const [loading, setLoading] = useState(false);

  // User form
  const [userForm, setUserForm] = useState({
    email: '',
    password: '',
    role: 'user',
  });

  // Asset form
  const [assetForm, setAssetForm] = useState({
    name: '',
    symbol: '',
    profitRate: 85,
    isActive: true,
    dataSource: 'realtime_db',
    realtimeDbPath: '',
    description: '',
  });

  useEffect(() => {
    loadUsers();
    loadAssets();
  }, []);

  const loadUsers = async () => {
    try {
      const data = await adminService.getAllUsers();
      setUsers(data.users);
    } catch (error) {
      console.error('Failed to load users', error);
    }
  };

  const loadAssets = async () => {
    try {
      const data = await assetsService.getAllAssets(false);
      setAssets(data.assets);
    } catch (error) {
      console.error('Failed to load assets', error);
    }
  };

  const handleCreateUser = async () => {
    setLoading(true);
    try {
      await adminService.createUser(userForm);
      alert('User created successfully!');
      setShowUserModal(false);
      setUserForm({ email: '', password: '', role: 'user' });
      loadUsers();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to create user');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateAsset = async () => {
    setLoading(true);
    try {
      await assetsService.createAsset(assetForm);
      alert('Asset created successfully!');
      setShowAssetModal(false);
      setAssetForm({
        name: '',
        symbol: '',
        profitRate: 85,
        isActive: true,
        dataSource: 'realtime_db',
        realtimeDbPath: '',
        description: '',
      });
      loadAssets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to create asset');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAsset = async (id: string) => {
    if (!confirm('Are you sure you want to delete this asset?')) return;
    try {
      await assetsService.deleteAsset(id);
      alert('Asset deleted successfully!');
      loadAssets();
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to delete asset');
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2 border-b">
          <button
            onClick={() => setActiveTab('users')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'users'
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Users size={20} className="inline mr-2" />
            Users
          </button>
          <button
            onClick={() => setActiveTab('assets')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'assets'
                ? 'border-b-2 border-primary-600 text-primary-600'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Package size={20} className="inline mr-2" />
            Assets
          </button>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Users Management</h2>
              <Button onClick={() => setShowUserModal(true)}>
                <Plus size={20} className="inline mr-2" />
                Add User
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Email</th>
                    <th className="text-left py-3 px-4">Role</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4">{user.email}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            user.role === 'super_admin'
                              ? 'bg-purple-100 text-purple-800'
                              : user.role === 'admin'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            user.isActive
                              ? 'bg-success-100 text-success-800'
                              : 'bg-danger-100 text-danger-800'
                          }`}
                        >
                          {user.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {formatDate(user.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Assets Tab */}
        {activeTab === 'assets' && (
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Assets Management</h2>
              <Button onClick={() => setShowAssetModal(true)}>
                <Plus size={20} className="inline mr-2" />
                Add Asset
              </Button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4">Name</th>
                    <th className="text-left py-3 px-4">Symbol</th>
                    <th className="text-left py-3 px-4">Profit Rate</th>
                    <th className="text-left py-3 px-4">Data Source</th>
                    <th className="text-left py-3 px-4">Status</th>
                    <th className="text-left py-3 px-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {assets.map((asset) => (
                    <tr key={asset.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium">{asset.name}</td>
                      <td className="py-3 px-4">{asset.symbol}</td>
                      <td className="py-3 px-4">
                        <span className="text-success-600 font-semibold">
                          {asset.profitRate}%
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">
                          {asset.dataSource}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            asset.isActive
                              ? 'bg-success-100 text-success-800'
                              : 'bg-danger-100 text-danger-800'
                          }`}
                        >
                          {asset.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button
                          onClick={() => handleDeleteAsset(asset.id)}
                          className="text-danger-600 hover:text-danger-800 p-2"
                        >
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {/* Create User Modal */}
        <Modal
          isOpen={showUserModal}
          onClose={() => setShowUserModal(false)}
          title="Create New User"
        >
          <Input
            label="Email"
            type="email"
            value={userForm.email}
            onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
            placeholder="user@example.com"
            required
          />
          <Input
            label="Password"
            type="password"
            value={userForm.password}
            onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
            placeholder="Minimum 8 characters"
            required
          />
          <Select
            label="Role"
            value={userForm.role}
            onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
            options={[
              { value: 'user', label: 'User' },
              { value: 'admin', label: 'Admin' },
            ]}
          />
          <Button onClick={handleCreateUser} fullWidth disabled={loading}>
            {loading ? 'Creating...' : 'Create User'}
          </Button>
        </Modal>

        {/* Create Asset Modal */}
        <Modal
          isOpen={showAssetModal}
          onClose={() => setShowAssetModal(false)}
          title="Create New Asset"
        >
          <Input
            label="Name"
            value={assetForm.name}
            onChange={(e) => setAssetForm({ ...assetForm, name: e.target.value })}
            placeholder="IDX STC"
            required
          />
          <Input
            label="Symbol"
            value={assetForm.symbol}
            onChange={(e) => setAssetForm({ ...assetForm, symbol: e.target.value })}
            placeholder="IDX_STC"
            required
          />
          <Input
            label="Profit Rate (%)"
            type="number"
            value={assetForm.profitRate}
            onChange={(e) => setAssetForm({ ...assetForm, profitRate: Number(e.target.value) })}
            min="0"
            max="100"
            required
          />
          <Select
            label="Data Source"
            value={assetForm.dataSource}
            onChange={(e) => setAssetForm({ ...assetForm, dataSource: e.target.value })}
            options={[
              { value: 'realtime_db', label: 'Firebase Realtime DB' },
              { value: 'api', label: 'External API' },
              { value: 'mock', label: 'Mock Data' },
            ]}
          />
          {assetForm.dataSource === 'realtime_db' && (
            <Input
              label="Realtime DB Path"
              value={assetForm.realtimeDbPath}
              onChange={(e) => setAssetForm({ ...assetForm, realtimeDbPath: e.target.value })}
              placeholder="/idx_stc/current_price"
            />
          )}
          <Input
            label="Description"
            value={assetForm.description}
            onChange={(e) => setAssetForm({ ...assetForm, description: e.target.value })}
            placeholder="Asset description"
          />
          <Button onClick={handleCreateAsset} fullWidth disabled={loading}>
            {loading ? 'Creating...' : 'Create Asset'}
          </Button>
        </Modal>
      </div>
    </Layout>
  );
};
