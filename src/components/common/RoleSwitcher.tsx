import React, { useState } from 'react';
import { ShieldAlert, UserCheck, KeyRound, ExternalLink, ChevronUp, ChevronDown, Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

interface RoleSwitcherProps {
  onNavigate: (page: string, params?: any) => void;
  currentPage: string;
}

export const RoleSwitcher: React.FC<RoleSwitcherProps> = ({ onNavigate, currentPage }) => {
  const { currentRole, switchRole } = useAuth();
  const { showToast } = useStore();
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    {
      id: 'customer' as const,
      label: 'Customer Mode',
      desc: 'Shop drops, cash on delivery checkout, order tracking, reviews & account',
      icon: <UserCheck className="w-4 h-4 text-white" />,
      badgeColor: 'bg-white text-black',
      targetPage: 'home',
    },
    {
      id: 'admin' as const,
      label: 'Store Admin',
      desc: 'Call Customer flow, order status updates, product & variant matrix inventory',
      icon: <ShieldAlert className="w-4 h-4 text-reckless-acid" />,
      badgeColor: 'bg-reckless-acid text-black',
      targetPage: 'admin-dashboard',
    },
    {
      id: 'superadmin' as const,
      label: 'Super Admin',
      desc: 'Manage admins, roles/permissions, system settings, audit logs & financial reports',
      icon: <KeyRound className="w-4 h-4 text-reckless-accent" />,
      badgeColor: 'bg-reckless-accent text-white',
      targetPage: 'admin-super',
    },
  ];

  const handleSwitch = (role: 'customer' | 'admin' | 'superadmin', targetPage: string) => {
    switchRole(role);
    showToast('Role Switched', `Now viewing as ${role.toUpperCase()}`, 'info');
    if (role === 'customer' && currentPage.startsWith('admin')) {
      onNavigate('home');
    } else if ((role === 'admin' || role === 'superadmin') && !currentPage.startsWith('admin')) {
      onNavigate(targetPage);
    }
  };

  return (
    <div className="fixed bottom-5 left-5 z-40">
      {/* Floating Control Button */}
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2.5 px-3.5 py-2.5 bg-reckless-black/90 backdrop-blur-md border border-white/20 text-white shadow-2xl hover:border-white transition-all text-xs font-mono group"
        >
          <span className="w-2 h-2 rounded-full bg-reckless-acid animate-ping" />
          <span className="font-bold uppercase tracking-wider">
            MODE: <span className="text-reckless-acid">{currentRole.toUpperCase()}</span>
          </span>
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>

        {/* Modal / Popup Options */}
        {isOpen && (
          <div className="absolute bottom-12 left-0 w-80 bg-reckless-dark border border-white/20 shadow-2xl p-4 text-reckless-offwhite animate-fade-in space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-display font-bold text-xs uppercase tracking-wider text-white">
                ROLE PERSPECTIVE SWITCHER
              </span>
              <span className="text-[10px] font-mono text-reckless-muted">V1 DEMO</span>
            </div>

            <p className="text-[11px] text-reckless-muted font-mono leading-tight">
              Switch role instantly to test customer ordering, admin fulfillment, or super admin audit logs.
            </p>

            <div className="space-y-2 pt-1">
              {roles.map((r) => {
                const isActive = currentRole === r.id;
                return (
                  <button
                    key={r.id}
                    onClick={() => {
                      handleSwitch(r.id, r.targetPage);
                      setIsOpen(false);
                    }}
                    className={`w-full text-left p-3 border transition-all flex items-start gap-3 ${
                      isActive
                        ? 'border-reckless-acid bg-reckless-charcoal/80 text-white'
                        : 'border-white/10 bg-black/40 hover:border-white/40 text-reckless-muted hover:text-white'
                    }`}
                  >
                    <div className="mt-0.5">{r.icon}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-xs uppercase tracking-wider text-white">
                          {r.label}
                        </span>
                        {isActive && <Check className="w-3.5 h-3.5 text-reckless-acid" />}
                      </div>
                      <p className="font-mono text-[10px] text-reckless-muted mt-0.5 leading-snug">
                        {r.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick Navigation link */}
            <div className="pt-2 border-t border-white/10 flex items-center justify-between">
              {currentPage.startsWith('admin') ? (
                <button
                  onClick={() => {
                    onNavigate('home');
                    setIsOpen(false);
                  }}
                  className="text-xs font-mono text-reckless-acid hover:underline flex items-center gap-1"
                >
                  <span>Go to Customer Store</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    onNavigate('admin-dashboard');
                    setIsOpen(false);
                  }}
                  className="text-xs font-mono text-reckless-acid hover:underline flex items-center gap-1"
                >
                  <span>Go to Admin Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
