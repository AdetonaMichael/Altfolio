import { Link, useLocation } from 'react-router-dom';
import { X, Home, Briefcase, BarChart3, Settings } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { icon } from '../../public';

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();
  const { user } = useAuth();

  const isActive = (path) => location.pathname === path || location.pathname.startsWith(path);

  const menuItems = [
    { icon: Home, label: 'Overview', path: '/dashboard' },
    { icon: Briefcase, label: 'Investments', path: '/dashboard/investments' },
    { icon: BarChart3, label: 'Analytics', path: '/dashboard/analytics' },
  ];

  const adminMenuItems = [
    { icon: Settings, label: 'Settings', path: '/dashboard/settings' },
  ];

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-black transform transition-transform duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-neutral-800">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white  flex items-center justify-center">
                <img src={icon} alt="ALTFolio Logo"  className=" text-center rounded-full" />
              </div>
              <h1 className="text-xl font-bold text-white">ALTFolio</h1>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 lg:hidden text-neutral-400 hover:text-white"
            >
              <X size={24} />
            </button>
          </div>

          <nav className="flex-1 p-6 space-y-2 flex flex-col">
            <div className="flex-1 space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      active
                        ? 'bg-white text-black'
                        : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>

            {user?.role === 'admin' && (
              <div className="border-t border-neutral-800 pt-4 space-y-2">
                <p className="text-xs font-semibold text-neutral-500 uppercase tracking-wider px-4 mb-2">Admin</p>
                {adminMenuItems.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.path);
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        active
                          ? 'bg-white text-black'
                          : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </nav>

          <div className="p-6 border-t border-neutral-800">
            <p className="text-xs text-neutral-500">© 2025 ALTFolio. All rights reserved.</p>
          </div>
        </div>
      </aside>
    </>
  );
}
