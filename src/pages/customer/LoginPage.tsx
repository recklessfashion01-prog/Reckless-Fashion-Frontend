import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, ShieldAlert, KeyRound, UserCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

interface LoginPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  const { login } = useAuth();
  const { showToast } = useStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Missing Email', 'Please provide your account email address.', 'warning');
      return;
    }

    setIsLoading(true);
    try {
      const loggedUser = await login(email, password);
      showToast('Authenticated', `Welcome back, ${loggedUser.name || loggedUser.email}.`, 'success');

      // Seamlessly redirect based on user role
      const r = (loggedUser.role || '').toLowerCase();
      if (r.includes('super')) {
        onNavigate('admin-super');
      } else if (r !== 'customer') {
        onNavigate('admin-dashboard');
      } else {
        onNavigate('home');
      }
    } catch (err: any) {
      showToast('Login Failed', err.message || 'Could not sign in. Please verify your email and password.', 'error');
    } finally {
      setIsLoading(false);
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

        <div className="text-center pt-2 font-mono text-xs text-reckless-muted border-t border-white/10">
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
