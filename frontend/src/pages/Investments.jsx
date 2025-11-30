import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuth } from '../hooks/useAuth';
import { formatCurrency } from '../utils/formatters';
import AddInvestmentModal from '../components/AddInvestmentModal';
import { Plus, Trash2, Edit2, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const InvestmentCard = ({ investment, isAdmin, onEdit, onDelete }) => {
  const returnAmount = investment.currentValue - investment.investedAmount;
  const returnPercent = ((returnAmount / investment.investedAmount) * 100).toFixed(2);
  const isPositive = returnAmount >= 0;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5 hover:shadow-md transition">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{investment.assetName}</h3>
          <p className="text-xs text-gray-500 mt-1">{investment.assetType}</p>
        </div>
        {isAdmin && (
          <div className="flex gap-2 ml-2">
            <button
              onClick={() => onEdit(investment)}
              className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
              title="Edit investment"
            >
              <Edit2 size={16} />
            </button>
            <button
              onClick={() => onDelete(investment._id)}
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
          <p className="text-gray-600 mb-1">Current Value</p>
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

      {investment.notes && (
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-600 line-clamp-2">{investment.notes}</p>
        </div>
      )}
    </div>
  );
};

export default function Investments() {
  const { user } = useAuth();
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingInvestment, setEditingInvestment] = useState(null);

  useEffect(() => {
    fetchInvestments();
  }, []);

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
      setShowModal(false);
      toast.success('Investment added successfully!');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to add investment';
      toast.error(message);
      throw error;
    }
  };

  const handleEditInvestment = async (formData) => {
    try {
      const response = await api.put(`/investments/${editingInvestment._id}`, formData);
      setInvestments(investments.map(inv => 
        inv._id === editingInvestment._id ? response.data.data : inv
      ));
      setShowModal(false);
      setEditingInvestment(null);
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
    setEditingInvestment(investment);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingInvestment(null);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Investments</h1>
          <p className="text-gray-600 text-sm mt-1">
            Manage your investment portfolio • {investments.length} investment{investments.length !== 1 ? 's' : ''}
          </p>
        </div>
        {user?.role === 'admin' && (
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-medium whitespace-nowrap"
          >
            <Plus size={20} />
            <span className="hidden sm:inline">Add Investment</span>
            <span className="sm:hidden">Add</span>
          </button>
        )}
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-12">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          <p className="mt-4 text-gray-500">Loading investments...</p>
        </div>
      ) : investments.length === 0 ? (
        <div className="bg-white border border-gray-200 rounded-lg p-12 text-center">
          <p className="text-gray-600">
            No investments yet. {user?.role === 'admin' ? 'Create one to get started!' : ''}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {investments.map((investment) => (
            <InvestmentCard
              key={investment._id}
              investment={investment}
              isAdmin={user?.role === 'admin'}
              onEdit={handleEditClick}
              onDelete={handleDeleteInvestment}
            />
          ))}
        </div>
      )}

      {showModal && (
        <AddInvestmentModal
          investment={editingInvestment}
          onClose={handleCloseModal}
          onSubmit={editingInvestment ? handleEditInvestment : handleAddInvestment}
        />
      )}
    </div>
  );
}