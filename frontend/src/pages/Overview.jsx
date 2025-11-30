import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { formatCurrency } from '../utils/formatters';
import { TrendingUp, Percent, ArrowUpRight, ArrowDownRight, Plus, Edit2, Trash2, X } from 'lucide-react';
import NairaIcon from '../components/NairaIcon';




const StatCard = ({ icon: Icon, title, value, subtitle, color, isPositive }) => (
  <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition min-w-[280px] flex-shrink-0">
    <div className="flex items-start justify-between">
      <div className="flex-1">
        <p className="text-sm text-gray-600 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-2">{value}</p>
        {subtitle && (
          <div className="flex items-center gap-1 mt-2">
            {isPositive !== undefined && (
              isPositive ? (
                <ArrowUpRight size={14} className="text-green-600" />
              ) : (
                <ArrowDownRight size={14} className="text-red-600" />
              )
            )}
            <p className={`text-xs font-medium ${color}`}>{subtitle}</p>
          </div>
        )}
      </div>
      <div className={`p-3 rounded-lg ${color.replace('text-', 'bg-').replace('-600', '-100').replace('-700', '-100')}`}>
        <Icon size={24} className={color} />
      </div>
    </div>
  </div>
);

const InvestmentCard = ({ investment, isAdmin, onEdit, onDelete, onView }) => {
  const returnAmount = investment.currentValue - investment.investedAmount;
  const returnPercent = ((returnAmount / investment.investedAmount) * 100).toFixed(2);
  const isPositive = returnAmount >= 0;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition cursor-pointer" onClick={() => onView(investment)}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{investment.assetName}</h3>
          <p className="text-xs text-gray-500 mt-1">{investment.assetType}</p>
        </div>
        {isAdmin && (
          <div className="flex gap-2 ml-2" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit(investment);
              }}
              className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
              title="Edit investment"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(investment._id);
              }}
              className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
              title="Delete investment"
            >
              <Trash2 size={16} />
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-gray-600 mb-1">Invested</p>
          <p className="font-semibold text-gray-900">{formatCurrency(investment.investedAmount)}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Current</p>
          <p className="font-semibold text-gray-900">{formatCurrency(investment.currentValue)}</p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Return</p>
          <p className={`font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(returnAmount)}
          </p>
        </div>
        <div>
          <p className="text-gray-600 mb-1">Return %</p>
          <p className={`font-semibold flex items-center gap-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {returnPercent}%
          </p>
        </div>
      </div>
    </div>
  );
};

const ViewInvestmentModal = ({ investment, onClose }) => {
  if (!investment) return null;

  const returnAmount = investment.currentValue - investment.investedAmount;
  const returnPercent = ((returnAmount / investment.investedAmount) * 100).toFixed(2);
  const isPositive = returnAmount >= 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-900">Investment Details</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="text-sm text-gray-600 font-medium">Asset Name</label>
            <p className="text-gray-900 font-semibold mt-1">{investment.assetName}</p>
          </div>

          <div>
            <label className="text-sm text-gray-600 font-medium">Asset Type</label>
            <p className="text-gray-900 mt-1">{investment.assetType}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 font-medium">Invested Amount</label>
              <p className="text-gray-900 font-semibold mt-1">{formatCurrency(investment.investedAmount)}</p>
            </div>
            <div>
              <label className="text-sm text-gray-600 font-medium">Current Value</label>
              <p className="text-gray-900 font-semibold mt-1">{formatCurrency(investment.currentValue)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-gray-600 font-medium">Return Amount</label>
              <p className={`font-semibold mt-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(returnAmount)}
              </p>
            </div>
            <div>
              <label className="text-sm text-gray-600 font-medium">Return Percentage</label>
              <p className={`font-semibold mt-1 flex items-center gap-1 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                {returnPercent}%
              </p>
            </div>
          </div>

          {investment.purchaseDate && (
            <div>
              <label className="text-sm text-gray-600 font-medium">Purchase Date</label>
              <p className="text-gray-900 mt-1">{new Date(investment.purchaseDate).toLocaleDateString()}</p>
            </div>
          )}

          {investment.notes && (
            <div>
              <label className="text-sm text-gray-600 font-medium">Notes</label>
              <p className="text-gray-900 mt-1">{investment.notes}</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

const InvestmentFormModal = ({ investment, onClose, onSubmit, isAdmin }) => {
  const [formData, setFormData] = useState({
    assetName: investment?.assetName || '',
    assetType: investment?.assetType || 'Startup',
    investedAmount: investment?.investedAmount || '',
    currentValue: investment?.currentValue || '',
    purchaseDate: investment?.purchaseDate ? new Date(investment.purchaseDate).toISOString().split('T')[0] : '',
    notes: investment?.notes || ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(formData);
      onClose();
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  const assetTypes = ['Startup', 'Crypto Fund', 'Farmland', 'Collectible', 'Other'];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-900">
            {investment ? 'Edit Investment' : 'Add Investment'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1.5">Asset Name</label>
            <input
              type="text"
              value={formData.assetName}
              onChange={(e) => setFormData({ ...formData, assetName: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              placeholder="e.g., TechStartup Inc"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1.5">Asset Type</label>
            <select
              value={formData.assetType}
              onChange={(e) => setFormData({ ...formData, assetType: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              required
            >
              {assetTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1.5">Invested Amount</label>
              <input
                type="number"
                step="0.01"
                value={formData.investedAmount}
                onChange={(e) => setFormData({ ...formData, investedAmount: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="0.00"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-900 mb-1.5">Current Value</label>
              <input
                type="number"
                step="0.01"
                value={formData.currentValue}
                onChange={(e) => setFormData({ ...formData, currentValue: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="0.00"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1.5">Purchase Date</label>
            <input
              type="date"
              value={formData.purchaseDate}
              onChange={(e) => setFormData({ ...formData, purchaseDate: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-1.5">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:border-transparent"
              rows="3"
              placeholder="Additional notes..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Saving...' : (investment ? 'Update' : 'Create')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function Overview() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedInvestment, setSelectedInvestment] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    fetchInvestments();
    checkAdminStatus();
  }, []);

  const checkAdminStatus = () => {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setIsAdmin(user.role === 'admin');
  };

  const fetchInvestments = async () => {
    try {
      const response = await api.get('/investments');
      setInvestments(response.data.data || []);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load investments');
      setLoading(false);
    }
  };

  const handleAddInvestment = async (formData) => {
    try {
      const response = await api.post('/investments', formData);
      setInvestments([response.data.data, ...investments]);
      toast.success('Investment added successfully!');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add investment';
      toast.error(message);
      throw error;
    }
  };

  const handleEditInvestment = async (formData) => {
    try {
      const response = await api.put(`/investments/${selectedInvestment._id}`, formData);
      setInvestments(investments.map(inv => 
        inv._id === selectedInvestment._id ? response.data.data : inv
      ));
      toast.success('Investment updated successfully!');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to update investment';
      toast.error(message);
      throw error;
    }
  };

  const handleDeleteInvestment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this investment?')) return;

    try {
      await api.delete(`/investments/${id}`);
      setInvestments(investments.filter((inv) => inv._id !== id));
      toast.success('Investment deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete investment');
    }
  };

  const handleEditClick = (investment) => {
    setSelectedInvestment(investment);
    setShowEditModal(true);
  };

  const handleViewClick = (investment) => {
    setSelectedInvestment(investment);
    setShowViewModal(true);
  };

  const calculateStats = () => {
    if (!investments.length) {
      return {
        totalInvested: 0,
        totalValue: 0,
        totalGain: 0,
        gainPercentage: 0,
      };
    }

    const totalInvested = investments.reduce((sum, inv) => sum + inv.investedAmount, 0);
    const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
    const totalGain = totalValue - totalInvested;
    const gainPercentage = totalInvested > 0 ? (totalGain / totalInvested) * 100 : 0;

    return { totalInvested, totalValue, totalGain, gainPercentage };
  };

  const stats = calculateStats();
  const recentInvestments = investments.slice(0, 6);

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Portfolio Overview</h1>
          <p className="text-gray-600 text-sm mt-1">Track and manage your alternative investments</p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-medium whitespace-nowrap"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Add Investment</span>
            <span className="sm:hidden">Add</span>
          </button>
        )}
      </div>

      <div className="mb-8 -mx-6 px-6 lg:mx-0 lg:px-0">
        <div className="flex gap-4 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible scrollbar-hide">
          <StatCard
            icon={NairaIcon}
            title="Total Invested"
            value={formatCurrency(stats.totalInvested)}
            color="text-gray-700"
          />
          <StatCard
            icon={TrendingUp}
            title="Current Value"
            value={formatCurrency(stats.totalValue)}
            color="text-gray-700"
          />
          <StatCard
            icon={NairaIcon}
            title="Total Return"
            value={formatCurrency(stats.totalGain)}
            subtitle={stats.totalGain >= 0 ? 'Positive' : 'Negative'}
            color={stats.totalGain >= 0 ? 'text-green-600' : 'text-red-600'}
            isPositive={stats.totalGain >= 0}
          />
          <StatCard
            icon={Percent}
            title="Return %"
            value={`${stats.gainPercentage.toFixed(2)}%`}
            subtitle={stats.gainPercentage >= 0 ? 'Positive' : 'Negative'}
            color={stats.gainPercentage >= 0 ? 'text-green-600' : 'text-red-600'}
            isPositive={stats.gainPercentage >= 0}
          />
        </div>
      </div>

      <div>
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900">Recent Investments</h2>
          <p className="text-sm text-gray-600 mt-1">
            {investments.length} investment{investments.length !== 1 ? 's' : ''}
          </p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
            <p className="mt-4 text-gray-500">Loading investments...</p>
          </div>
        ) : recentInvestments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {recentInvestments.map((investment) => (
              <InvestmentCard
                key={investment._id}
                investment={investment}
                isAdmin={isAdmin}
                onEdit={handleEditClick}
                onDelete={handleDeleteInvestment}
                onView={handleViewClick}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
            <p className="text-gray-600">
              No investments yet. {isAdmin ? 'Create one to get started!' : ''}
            </p>
          </div>
        )}
      </div>

      {showAddModal && (
        <InvestmentFormModal
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddInvestment}
          isAdmin={isAdmin}
        />
      )}

      {showEditModal && selectedInvestment && (
        <InvestmentFormModal
          investment={selectedInvestment}
          onClose={() => {
            setShowEditModal(false);
            setSelectedInvestment(null);
          }}
          onSubmit={handleEditInvestment}
          isAdmin={isAdmin}
        />
      )}

      {showViewModal && selectedInvestment && (
        <ViewInvestmentModal
          investment={selectedInvestment}
          onClose={() => {
            setShowViewModal(false);
            setSelectedInvestment(null);
          }}
        />
      )}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}