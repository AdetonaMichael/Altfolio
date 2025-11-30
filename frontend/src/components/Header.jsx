import { Menu, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import toast from 'react-hot-toast';

export default function Header({ onMenuClick }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-neutral-200 px-6 py-4 flex items-center justify-between">
      <button onClick={onMenuClick} className="lg:hidden text-black hover:text-neutral-600">
        <Menu size={24} />
      </button>

      <div className="flex-1"></div>

      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className="font-medium text-black text-sm">{user?.name}</p>
          <p className="text-xs text-neutral-500 capitalize">{user?.role}</p>
        </div>
        <button
          onClick={handleLogout}
          className="p-2 hover:bg-neutral-100 rounded-lg transition-colors text-neutral-600 hover:text-black"
          title="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
