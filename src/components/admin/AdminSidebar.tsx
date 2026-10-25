import React from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  Layers,
  FolderTree,
  Flame,
  Boxes,
  Tag,
  Star,
  Users,
  Bell,
  BarChart3,
  ShieldCheck,
  ExternalLink,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

interface AdminSidebarProps {
  currentPage: string;
  onNavigate: (page: string, params?: any) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  currentPage,
  onNavigate,
  isOpen = false,
  onClose,
}) => {
  const { user, isSuperAdmin, logout } = useAuth();
  const { showToast } = useStore();

  const handleLogout = async () => {
    if (onClose) onClose();
    await logout();
    showToast('Signed Out', 'Admin session ended successfully.', 'info');
    onNavigate('home');
  };

  const links = [
    { id: 'admin-dashboard', label: 'DASHBOARD', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'admin-orders', label: 'ORDERS', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'admin-products', label: 'PRODUCTS', icon: <Layers className="w-4 h-4" /> },
    { id: 'admin-product-interest', label: 'CUSTOMER INTEREST & BEST SELLERS', icon: <Flame className="w-4 h-4 text-reckless-acid" /> },
    { id: 'admin-inventory', label: 'INVENTORY & VARIANTS', icon: <Boxes className="w-4 h-4" /> },
    { id: 'admin-categories', label: 'CATEGORIES', icon: <FolderTree className="w-4 h-4" /> },
    { id: 'admin-collections', label: 'COLLECTIONS / DROPS', icon: <Flame className="w-4 h-4" /> },
    { id: 'admin-coupons', label: 'COUPONS & PROMOS', icon: <Tag className="w-4 h-4" /> },
    { id: 'admin-reviews', label: 'REVIEWS MODERATION', icon: <Star className="w-4 h-4" /> },
    { id: 'admin-customers', label: 'CUSTOMERS', icon: <Users className="w-4 h-4" /> },
    { id: 'admin-reports', label: 'REPORTS & ANALYTICS', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'admin-notifications', label: 'SYSTEM ALERTS', icon: <Bell className="w-4 h-4" /> },
  ];

  if (isSuperAdmin) {
    links.push({
      id: 'admin-super',
      label: 'SUPER ADMIN & LOGS',
      icon: <ShieldCheck className="w-4 h-4 text-reckless-acid" />,
    });
  }

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between p-4 bg-reckless-dark text-reckless-offwhite border-r border-white/10 w-64">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 flex items-center justify-center shrink-0">
              <img src="/reckless-symbol-white.png" alt="RECKLESS" className="h-full w-full object-contain filter drop-shadow-[0_0_8px_rgba(200,255,0,0.25)]" />
            </div>
            <div>
              <span className="font-bebas text-xl tracking-wider text-white leading-none block">RECKLESS</span>
              <span className="font-mono text-[9px] uppercase tracking-widest text-reckless-acid block mt-0.5">
                ADMIN CONSOLE
              </span>
            </div>
          </div>
          {onClose && (
            <button onClick={onClose} className="lg:hidden p-1 text-reckless-muted hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1">
          {links.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id);
                  if (onClose) onClose();
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-display uppercase tracking-wider transition-all border ${
                  isActive
                    ? 'border-reckless-acid bg-reckless-charcoal text-white font-bold'
                    : 'border-transparent text-reckless-muted hover:text-white hover:bg-white/5'
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / Exit Links */}
      <div className="pt-4 border-t border-white/10 space-y-2">
        <button
          onClick={() => {
            onNavigate('home');
            if (onClose) onClose();
          }}
          className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-reckless-muted hover:text-white hover:bg-white/5 transition-colors border border-white/10"
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-3.5 h-3.5" />
            VIEW STOREFRONT
          </span>
        </button>

        <div className="flex items-center justify-between p-2 font-mono text-[11px] text-reckless-muted">
          <div>
            <span className="text-white block font-bold truncate max-w-[120px]">
              {user?.name || 'Admin'}
            </span>
            <span className="text-[10px] text-reckless-acid uppercase">
              {isSuperAdmin ? 'Super Admin' : 'Admin'}
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="p-1.5 text-reckless-red hover:bg-red-950/40 transition-colors"
            title="Sign out and return to Home"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0 sticky top-0 h-screen">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
          <div className="relative w-64 shadow-2xl h-full">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
