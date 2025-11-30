import { 
  Rocket, 
  Bitcoin, 
  Sprout, 
  Palette, 
  Package, 
  TrendingUp 
} from 'lucide-react';

export const formatCurrency = (value) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatPercentage = (value) => {
  return `${(value * 100).toFixed(2)}%`;
};

export const getAssetTypeIcon = (type) => {
  const icons = {
    'Startup': Rocket,
    'Crypto Fund': Bitcoin,
    'Farmland': Sprout,
    'Collectible': Palette,
    'Other': Package,
  };
  return icons[type] || TrendingUp;
};

export const getAssetTypeColor = (type) => {
  const colors = {
    'Startup': 'bg-blue-100 text-blue-800',
    'Crypto Fund': 'bg-purple-100 text-purple-800',
    'Farmland': 'bg-green-100 text-green-800',
    'Collectible': 'bg-pink-100 text-pink-800',
    'Other': 'bg-gray-100 text-gray-800',
  };
  return colors[type] || 'bg-gray-100 text-gray-800';
};

// Usage example in your components:
// const Icon = getAssetTypeIcon('Startup');
// return <Icon size={20} className="text-blue-600" />;