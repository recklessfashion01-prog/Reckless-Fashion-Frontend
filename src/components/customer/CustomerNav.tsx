import React from 'react';
import {
  LayoutDashboard,
  User,
  MapPin,
  Package,
  Heart,
  Bell,
  Star,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

interface CustomerNavProps {
  currentPage: string;
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerNav: React.FC<CustomerNavProps> = ({ currentPage, onNavigate }) => {
  const { user, logout } = useAuth();
  const { wishlist, unreadNotifsCount, showToast } = useStore();

  const links = [
    { id: 'customer-dashboard', label: 'DASHBOARD', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'customer-profile', label: 'PROFILE & ACCOUNT', icon: <User className="w-4 h-4" /> },
    { id: 'customer-addresses', label: 'SAVED ADDRESSES', icon: <MapPin className="w-4 h-4" /> },
    { id: 'customer-orders', label: 'MY ORDERS', icon: <Package className="w-4 h-4" /> },
    { id: 'wishlist', label: 'WISHLIST', count: wishlist.length, icon: <Heart className="w-4 h-4" /> },
    { id: 'customer-notifications', label: 'NOTIFICATIONS', count: unreadNotifsCount, icon: <Bell className="w-4 h-4" /> },
    { id: 'customer-reviews', label: 'MY REVIEWS', icon: <Star className="w-4 h-4" /> },
  ];

  const handleLogout = async () => {
    await logout();
    showToast('Logged Out', 'You have been signed out successfully.', 'info');
    onNavigate('home');
  };

  return (
    <div className="bg-reckless-card border border-white/10 p-5 space-y-6">
      {/* User Header */}
      <div className="flex items-center gap-3 pb-5 border-b border-white/10">
        <div className="w-12 h-12 border border-white/20 bg-reckless-dark overflow-hidden flex items-center justify-center font-display font-bold text-lg text-white">
          {user?.avatar ? (
            <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
          ) : (
            user?.name.charAt(0) || 'R'
          )}
        </div>
        <div className="min-w-0">
          <h3 className="font-display font-bold text-sm uppercase text-white truncate">
            {user?.name || 'MEMBER'}
          </h3>
          <span className="font-mono text-xs text-reckless-acid block">
            {user?.phone || 'RECKLESS SQUAD'}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="space-y-1">
        {links.map((link) => {
          const isActive = currentPage === link.id;
          return (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={`w-full flex items-center justify-between p-3 text-xs font-display uppercase tracking-wider transition-all border ${
                isActive
                  ? 'border-white bg-white text-black font-bold'
                  : 'border-transparent text-reckless-muted hover:border-white/20 hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-3">
                {link.icon}
                <span>{link.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {link.count !== undefined && link.count > 0 && (
                  <span
                    className={`font-mono text-[10px] px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-black text-white' : 'bg-reckless-acid text-black font-bold'
                    }`}
                  >
                    {link.count}
                  </span>
                )}
                <ChevronRight className="w-3.5 h-3.5 opacity-50" />
              </div>
            </button>
          );
        })}

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-between p-3 text-xs font-display uppercase tracking-wider text-reckless-red hover:bg-red-950/30 transition-colors border border-transparent hover:border-red-900/40 mt-4"
        >
          <div className="flex items-center gap-3">
            <LogOut className="w-4 h-4" />
            <span>LOGOUT</span>
          </div>
        </button>
      </div>
    </div>
  );
};
