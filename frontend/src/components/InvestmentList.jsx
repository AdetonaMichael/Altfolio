import { Trash2 } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatters';

export default function InvestmentList({ investments, onDelete }) {
  if (!investments.length) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-12 text-center">
        <p className="text-neutral-500 text-lg">No investments found</p>
        <p className="text-neutral-400 mt-2">Start by adding your first investment</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {investments.map((investment) => {
        const gain = investment.currentValue - investment.investedAmount;
        const gainPercent = (gain / investment.investedAmount) * 100;

        return (
          <div
            key={investment._id}
            className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold text-black">{investment.assetName}</h3>
                  <span className="px-3 py-1 bg-neutral-200 text-neutral-800 text-xs font-medium rounded-full">
                    {investment.assetType}
                  </span>
                </div>
                {investment.description && (
                  <p className="text-sm text-neutral-600 mt-2">{investment.description}</p>
                )}
                <p className="text-xs text-neutral-500 mt-3">
                  Invested on {formatDate(investment.investmentDate)}
                </p>
              </div>

              <div className="text-right ml-4">
                <p className={`text-lg font-bold ${gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {gain >= 0 ? '+' : ''}{formatCurrency(gain)}
                </p>
                <p className="text-sm text-neutral-500 mt-1">
                  {gainPercent >= 0 ? '+' : ''}{gainPercent.toFixed(2)}%
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-neutral-200">
              <div>
                <p className="text-xs text-neutral-500 font-medium">Invested</p>
                <p className="text-sm font-bold text-black mt-1">{formatCurrency(investment.investedAmount)}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 font-medium">Current Value</p>
                <p className="text-sm font-bold text-black mt-1">{formatCurrency(investment.currentValue)}</p>
              </div>
              <div>
                <p className="text-xs text-neutral-500 font-medium">Owners</p>
                <p className="text-sm font-bold text-black mt-1">{investment.owners?.length || 1}</p>
              </div>
            </div>

            {/* Actions */}
            {onDelete && (
              <div className="flex justify-end mt-4 pt-4 border-t border-neutral-200">
                <button
                  onClick={() => onDelete(investment._id)}
                  className="flex items-center gap-2 px-3 py-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors text-sm font-medium"
                >
                  <Trash2 size={16} />
                  Delete
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
