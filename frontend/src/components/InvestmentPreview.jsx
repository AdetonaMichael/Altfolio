import { formatCurrency, formatDate } from '../utils/formatters';

export default function InvestmentPreview({ investment }) {
  const gain = investment.currentValue - investment.investedAmount;
  const gainPercent = (gain / investment.investedAmount) * 100;

  return (
    <div className="p-6 hover:bg-neutral-50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="font-medium text-black">{investment.assetName}</h3>
          <p className="text-sm text-neutral-500 mt-1">
            {investment.assetType} • Invested {formatDate(investment.investmentDate)}
          </p>
        </div>
        <div className="text-right">
          <p className={`font-medium ${gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(gain)}
          </p>
          <p className="text-sm text-neutral-500">
            ({gainPercent.toFixed(2)}%)
          </p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-neutral-200">
        <div>
          <p className="text-xs text-neutral-500">Invested</p>
          <p className="text-sm font-medium text-black">{formatCurrency(investment.investedAmount)}</p>
        </div>
        <div>
          <p className="text-xs text-neutral-500">Current Value</p>
          <p className="text-sm font-medium text-black">{formatCurrency(investment.currentValue)}</p>
        </div>
      </div>
    </div>
  );
}
