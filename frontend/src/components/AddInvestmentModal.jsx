import { useState } from 'react';
import { X } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AddInvestmentModal({ onClose, onSubmit }) {
  const [formData, setFormData] = useState({
    assetName: '',
    assetType: 'Startup',
    investedAmount: '',
    investmentDate: new Date().toISOString().split('T')[0],
    currentValue: '',
    description: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'investedAmount' || name === 'currentValue' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onSubmit(formData);
      setFormData({
        assetName: '',
        assetType: 'Startup',
        investedAmount: '',
        investmentDate: new Date().toISOString().split('T')[0],
        currentValue: '',
        description: '',
      });
    } catch (error) {
      toast.error('Failed to submit form');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-xl font-bold text-black">Add Investment</h2>
          <button onClick={onClose} className="text-neutral-400 hover:text-black">
            <X size={24} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Asset Name */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">Asset Name</label>
            <input
              type="text"
              name="assetName"
              value={formData.assetName}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="e.g., Tech Startup X"
              required
            />
          </div>

          {/* Asset Type */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">Asset Type</label>
            <select
              name="assetType"
              value={formData.assetType}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            >
              <option value="Startup">Startup</option>
              <option value="Crypto Fund">Crypto Fund</option>
              <option value="Farmland">Farmland</option>
              <option value="Collectible">Collectible</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Invested Amount */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">Invested Amount ($)</label>
            <input
              type="number"
              name="investedAmount"
              value={formData.investedAmount}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          {/* Investment Date */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">Investment Date</label>
            <input
              type="date"
              name="investmentDate"
              value={formData.investmentDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
          </div>

          {/* Current Value */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">Current Value ($)</label>
            <input
              type="number"
              name="currentValue"
              value={formData.currentValue}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
              placeholder="0.00"
              step="0.01"
              min="0"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-black mb-2">Description (Optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none"
              placeholder="Add any notes about this investment"
              rows="3"
            ></textarea>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-neutral-300 text-black rounded-lg hover:bg-neutral-50 transition-colors font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-4 py-2 bg-black text-white rounded-lg hover:bg-neutral-800 disabled:opacity-50 transition-colors font-medium"
            >
              {loading ? 'Adding...' : 'Add Investment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
