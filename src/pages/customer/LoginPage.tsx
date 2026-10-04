import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, ShieldAlert, KeyRound, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

interface LoginPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const { login, switchRole } = useAuth();
  const { showToast } = useStore();

  const [email, setEmail] = useState('karim.street@reckless.eg');
  const [password, setPassword] = useState('••••••••');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await login(email);
      showToast('Logged In', 'Welcome back to the underground.', 'success');
      onNavigate('customer-dashboard');
    } catch (err) {
      showToast('Login Failed', 'Invalid credentials.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = (role: 'customer' | 'admin' | 'superadmin') => {
    switchRole(role);
    if (role === 'customer') {
      login('karim.street@reckless.eg');
      showToast('Demo Mode', 'Logged in as Karim Mostafa (Customer)', 'info');
      onNavigate('customer-dashboard');
    } else if (role === 'admin') {
      showToast('Admin Mode', 'Logged in as Admin Manager', 'info');
      onNavigate('admin-dashboard');
    } else {
      showToast('Super Admin Mode', 'Logged in as Super Admin', 'info');
      onNavigate('admin-super');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8">
      {/* Brand Auth Card */}
      <div className="bg-reckless-dark border border-white/20 p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/10 shadow-[0_0_25px_rgba(255,255,255,0.06)]">
            <img
              src="/reckless-symbol-white.png"
              alt="RECKLESS"
              className="h-full w-full object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]"
            />
          </div>
          <div>
            <h1 className="font-bebas text-3xl uppercase text-white tracking-wider">
              UNDERGROUND ACCESS
            </h1>
            <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider mt-1">
              Sign in to manage addresses, tracking, and drops
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
          <div className="space-y-1.5">
            <label className="text-reckless-muted uppercase">EMAIL ADDRESS</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@reckless.eg"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
              />
              <Mail className="w-4 h-4 text-reckless-muted absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-reckless-muted uppercase">PASSWORD</label>
              <button
                type="button"
                onClick={() => onNavigate('forgot-password')}
                className="text-[11px] text-reckless-acid hover:underline"
              >
                FORGOT PASSWORD?
              </button>
            </div>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-white"
              />
              <Lock className="w-4 h-4 text-reckless-muted absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>

          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="remember"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 bg-black text-white rounded-none"
            />
            <label htmlFor="remember" className="text-reckless-muted cursor-pointer uppercase text-[11px]">
              REMEMBER ME ON THIS DEVICE
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full streetwear-btn-primary py-3.5 text-xs flex items-center justify-center gap-2 group mt-2"
          >
            <span>{isLoading ? 'AUTHENTICATING...' : 'ENTER THE UNDERGROUND'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        {/* Quick Demo Access Switcher */}
        <div className="pt-4 border-t border-white/10 space-y-2.5">
          <span className="font-mono text-[10px] uppercase text-reckless-muted tracking-wider block text-center">
            INSTANT 1-CLICK DEMO ACCESS
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => handleQuickDemoLogin('customer')}
              className="p-2 border border-white/20 bg-black/50 hover:border-white text-[10px] font-mono text-white uppercase text-center"
            >
              CUSTOMER
            </button>
            <button
              onClick={() => handleQuickDemoLogin('admin')}
              className="p-2 border border-reckless-acid/40 bg-reckless-charcoal hover:border-reckless-acid text-[10px] font-mono text-reckless-acid uppercase text-center font-bold"
            >
              ADMIN
            </button>
            <button
              onClick={() => handleQuickDemoLogin('superadmin')}
              className="p-2 border border-reckless-accent/40 bg-reckless-charcoal hover:border-reckless-accent text-[10px] font-mono text-reckless-accent uppercase text-center font-bold"
            >
              SUPER ADMIN
            </button>
          </div>
        </div>

        <div className="text-center pt-2 font-mono text-xs text-reckless-muted">
          <span>DON'T HAVE AN ACCOUNT? </span>
          <button
            onClick={() => onNavigate('register')}
            className="text-white font-bold hover:underline ml-1"
          >
            REGISTER HERE
          </button>
        </div>
      </div>
    </div>
  );
};
