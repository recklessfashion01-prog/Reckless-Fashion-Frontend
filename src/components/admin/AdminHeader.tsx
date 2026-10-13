import React, { useState, useEffect, useRef } from 'react';
import { Menu, Bell, ShieldAlert, Sparkles, ExternalLink, ChevronDown, LogOut, User, ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  onOpenMobileMenu: () => void;
  onNavigate: (page: string, params?: any) => void;
  actions?: React.ReactNode;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  title,
  subtitle,
  onOpenMobileMenu,
  onNavigate,
  actions,
}) => {
  const { user, currentRole, isSuperAdmin, logout } = useAuth();
  const { unreadNotifsCount, showToast } = useStore();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = async () => {
    setDropdownOpen(false);
    await logout();
    showToast('Signed Out', 'Admin session ended successfully.', 'info');
    onNavigate('home');
  };

  return (
    <header className="sticky top-0 z-30 bg-reckless-black/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-4 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 text-reckless-muted hover:text-white"
        >
          <Menu className="w-6 h-6" />
        </button>

        <div>
          <h1 className="font-display font-black text-xl sm:text-2xl uppercase tracking-wider text-white">
            {title}
          </h1>
          {subtitle && (
            <p className="font-mono text-xs text-reckless-muted mt-0.5">{subtitle}</p>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        {actions}

        {/* System Alert Bell */}
        <button
          onClick={() => onNavigate('admin-notifications')}
          className="p-2 border border-white/15 text-reckless-offwhite hover:border-white hover:text-white transition-colors relative"
          title="System Notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadNotifsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-reckless-acid rounded-full animate-ping" />
          )}
        </button>

        {/* User Name Dropdown Menu */}
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 px-3 py-1.5 bg-reckless-charcoal border border-white/15 hover:border-white/40 transition-colors font-mono text-xs text-white"
          >
            <div className="w-5 h-5 bg-reckless-acid text-black font-bold flex items-center justify-center text-[10px]">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
            <div className="hidden sm:block text-left">
              <span className="font-bold block leading-none">{user?.name ? user.name.split(' ')[0] : 'Admin'}</span>
              <span className="text-[9px] text-reckless-acid uppercase font-mono">{currentRole}</span>
            </div>
            <ChevronDown className={`w-3.5 h-3.5 text-reckless-muted transition-transform ${dropdownOpen ? 'rotate-180 text-white' : ''}`} />
          </button>

          {/* Admin User Dropdown */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-64 bg-reckless-dark border border-white/20 shadow-2xl p-2 font-mono text-xs z-50 animate-fade-in divide-y divide-white/10">
              {/* Profile Card */}
              <div className="p-2.5 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white truncate max-w-[140px]">
                    {user?.name || 'Administrator'}
                  </span>
                  <span className="stamp-badge border-reckless-acid/50 text-reckless-acid text-[9px] bg-black">
                    {currentRole?.toUpperCase()}
                  </span>
                </div>
                <p className="text-[10px] text-reckless-muted truncate">
                  {user?.email || 'admin@reckless.eg'}
                </p>
              </div>

              {/* Links */}
              <div className="py-1.5 space-y-0.5">
                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    onNavigate('home');
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-reckless-offwhite hover:bg-white/10 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-reckless-muted" />
                  <span>VIEW STOREFRONT</span>
                </button>

                <button
                  onClick={() => {
                    setDropdownOpen(false);
                    onNavigate('customer-profile');
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-reckless-offwhite hover:bg-white/10 hover:text-white transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-reckless-acid" />
                  <span>ACCOUNT PROFILE</span>
                </button>

                {isSuperAdmin && (
                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      onNavigate('admin-super');
                    }}
                    className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-amber-400 hover:bg-amber-400 hover:text-black font-bold transition-colors"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>SUPER ADMIN GOVERNANCE</span>
                  </button>
                )}
              </div>

              {/* Logout Button */}
              <div className="pt-1.5">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 text-left text-red-400 hover:bg-red-950/50 hover:text-red-300 font-bold transition-colors uppercase"
                >
                  <LogOut className="w-3.5 h-3.5 text-red-500" />
                  <span>LOGOUT (REDIRECT TO HOME)</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* View Store button */}
        <button
          onClick={() => onNavigate('home')}
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-white/20 text-reckless-muted hover:text-white hover:border-white transition-colors"
        >
          <span>STORE</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>
    </header>
  );
};
