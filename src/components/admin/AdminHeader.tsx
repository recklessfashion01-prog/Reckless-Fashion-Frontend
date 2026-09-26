import React from 'react';
import { Menu, Bell, ShieldAlert, Sparkles, ExternalLink } from 'lucide-react';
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
  const { user, currentRole } = useAuth();
  const { unreadNotifsCount } = useStore();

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

        {/* Live Role Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-reckless-charcoal border border-white/15 font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-reckless-acid animate-pulse" />
          <span className="text-white uppercase font-bold">{currentRole}</span>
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
