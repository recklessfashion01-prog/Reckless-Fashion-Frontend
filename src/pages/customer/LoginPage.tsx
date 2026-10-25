import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, ShieldAlert, KeyRound, UserCheck, Eye, EyeOff, RefreshCw, Sparkles } from 'lucide-react';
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
  const [showPassword, setShowPassword] = useState(false);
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
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Ambient Lighting & Backdrop Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-reckless-acid/8 rounded-full blur-[140px] animate-pulse-glow" />
        <div className="absolute bottom-12 right-1/4 w-[350px] h-[350px] bg-white/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-texture-overlay opacity-30" />
      </div>

      <div className="w-full max-w-md relative z-10 animate-auth-entrance">
        {/* Glassmorphic Card */}
        <div className="glass-card-brutal shimmer-gleam p-6 sm:p-10 relative overflow-hidden">
          {/* Tech Neon Corner Accents */}
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-reckless-acid" />
          <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-reckless-acid" />
          <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-reckless-acid" />
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-reckless-acid" />

          {/* Logo & Header */}
          <div className="text-center space-y-4">
            <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
              {/* Rotating Ambient Ring on Brand Icon */}
              <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-spin-slow pointer-events-none" />
              <div className="absolute inset-2 rounded-full border border-reckless-acid/30 animate-spin-reverse-slow pointer-events-none" />

              <div className="relative w-18 h-18 rounded-none p-2 bg-white/[0.04] border border-white/20 backdrop-blur-md shadow-[0_0_25px_rgba(255,255,255,0.08)] group hover:border-reckless-acid/60 transition-all duration-300 flex items-center justify-center">
                <img
                  src="/reckless-symbol-white.png"
                  alt="RECKLESS"
                  className="h-full w-full object-contain filter drop-shadow-[0_0_12px_rgba(255,255,255,0.3)] group-hover:scale-105 group-hover:drop-shadow-[0_0_16px_rgba(216,255,0,0.4)] transition-all duration-300 select-none"
                />
              </div>
            </div>

            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-black/60 border border-white/10 text-reckless-muted font-mono text-[10px] uppercase tracking-widest mb-1.5">
                <span className="w-1.5 h-1.5 bg-reckless-acid rounded-full animate-ping" />
                <span>MEMBER GATEWAY</span>
              </div>
              <h1 className="font-bebas text-3xl sm:text-4xl uppercase text-white tracking-wider leading-none">
                UNDERGROUND ACCESS
              </h1>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider mt-1.5">
                Sign in to manage addresses, tracking, and drops
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-4 font-mono text-xs">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px] tracking-wider">
                EMAIL ADDRESS
              </label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@reckless.eg"
                  className="w-full glass-input px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                />
                <Mail className="w-4 h-4 text-reckless-muted absolute right-3.5 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-reckless-muted uppercase text-[11px] tracking-wider">
                  PASSWORD
                </label>
                <button
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="text-[11px] text-reckless-acid hover:underline transition-colors"
                >
                  FORGOT PASSWORD?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full glass-input px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-reckless-muted hover:text-white transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="remember"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 bg-black border-white/20 text-reckless-acid rounded-none focus:ring-0 cursor-pointer"
              />
              <label htmlFor="remember" className="text-reckless-muted cursor-pointer uppercase text-[11px] select-none hover:text-white transition-colors">
                REMEMBER ME ON THIS DEVICE
              </label>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full streetwear-btn-primary py-4 text-xs flex items-center justify-center gap-2.5 group mt-3 shadow-2xl relative overflow-hidden"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-reckless-black" />
                  <span>AUTHENTICATING ACCESS...</span>
                </>
              ) : (
                <>
                  <span>ENTER THE UNDERGROUND</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Footer switch */}
          <div className="text-center pt-5 mt-4 font-mono text-xs text-reckless-muted border-t border-white/10">
            <span>DON'T HAVE AN ACCOUNT? </span>
            <button
              onClick={() => onNavigate('register')}
              className="text-reckless-acid font-bold hover:underline ml-1"
            >
              REGISTER HERE
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
