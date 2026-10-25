import React, { useState } from 'react';
import { ArrowRight, Lock, Mail, User, Phone, Check, RefreshCw, Eye, EyeOff, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';

interface RegisterPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onNavigate }) => {
  const { register } = useAuth();
  const { showToast } = useStore();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  // Compute password strength (0 to 4)
  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 6) score++;
    if (password.length >= 10) score++;
    if (/[A-Z]/.test(password) || /[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    return score;
  };

  const strength = getPasswordStrength();
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      showToast('Password Mismatch', 'Passwords do not match.', 'warning');
      return;
    }

    if (password.length < 6) {
      showToast('Password Weak', 'Password must be at least 6 characters.', 'warning');
      return;
    }

    setIsLoading(true);
    try {
      await register(name, email, phone, password);
      showToast('Welcome to RECKLESS', 'Account created! Welcome email & RECKLESS10 voucher sent to your inbox.', 'success');
      onNavigate('home');
    } catch (err: any) {
      showToast('Registration Error', err.message || 'Unable to create account. Try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-reckless-acid/8 rounded-full blur-[140px] animate-pulse-glow" />
        <div className="absolute bottom-10 right-1/4 w-[350px] h-[350px] bg-white/5 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-texture-overlay opacity-30" />
      </div>

      <div className="w-full max-w-lg relative z-10 animate-auth-entrance">
        {/* Glassmorphic Brutalist Card with Shimmer Reflection */}
        <div className="glass-card-brutal shimmer-gleam p-6 sm:p-10 relative overflow-hidden">
          {/* Tech Neon Corner Accents */}
          <span className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-reckless-acid" />
          <span className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-reckless-acid" />
          <span className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-reckless-acid" />
          <span className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-reckless-acid" />

          {/* Top Brand Header */}
          <div className="text-center space-y-4">
            <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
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
                <span>MEMBERSHIP PRIVILEGES</span>
              </div>
              <h1 className="font-bebas text-3xl sm:text-4xl uppercase text-white tracking-wider leading-none">
                JOIN RECKLESS SQUAD
              </h1>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider mt-1.5">
                Create account for early drops, 1-click address & 10% off code
              </p>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 pt-4 font-mono text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px] tracking-wider">
                  FULL NAME *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Ziad Yasser"
                    className="w-full glass-input px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none uppercase"
                  />
                  <User className="w-4 h-4 text-reckless-muted absolute right-3.5 top-3 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px] tracking-wider">
                  MOBILE PHONE *
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="010XXXXXXXX"
                    className="w-full glass-input px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                  />
                  <Phone className="w-4 h-4 text-reckless-muted absolute right-3.5 top-3 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px] tracking-wider">
                EMAIL ADDRESS *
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

            {/* Password Creation with Animated Strength Meter */}
            <div className="space-y-2 p-4 bg-black/50 border border-white/10 backdrop-blur-md">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px] tracking-wider flex items-center justify-between">
                  <span>CREATE PASSWORD *</span>
                  <span className="text-[10px] text-reckless-acid font-bold">
                    {strength === 0 && 'ENTER AT LEAST 6 CHARACTERS'}
                    {strength === 1 && 'WEAK CIPHER'}
                    {strength === 2 && 'MEDIUM CIPHER'}
                    {strength === 3 && 'STRONG CIPHER'}
                    {strength === 4 && 'MAX RESILIENT CIPHER'}
                  </span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Create your secure password"
                    className="w-full glass-input px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-reckless-muted hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Animated Progress Bars for Password Strength */}
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1.5 transition-all duration-300 ${
                      strength >= step
                        ? strength === 4
                          ? 'bg-reckless-acid shadow-[0_0_8px_rgba(216,255,0,0.6)]'
                          : strength >= 2
                          ? 'bg-reckless-acid/80'
                          : 'bg-white/60'
                        : 'bg-white/10'
                    }`}
                  />
                ))}
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="text-reckless-muted uppercase text-[11px] tracking-wider flex items-center justify-between">
                  <span>CONFIRM PASSWORD *</span>
                  {passwordsMatch && (
                    <span className="text-[10px] text-reckless-acid flex items-center gap-1 font-bold animate-digit-bounce">
                      <Check className="w-3 h-3" /> MATCHES
                    </span>
                  )}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className={`w-full glass-input px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none ${
                      passwordsMatch ? 'border-reckless-acid/80' : ''
                    }`}
                  />
                  <Lock className="w-4 h-4 text-reckless-muted absolute right-3.5 top-3 pointer-events-none" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="terms"
                required
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 bg-black border-white/20 text-reckless-acid rounded-none focus:ring-0 cursor-pointer"
              />
              <label htmlFor="terms" className="text-reckless-muted cursor-pointer uppercase text-[11px] select-none hover:text-white transition-colors">
                I AGREE TO RECKLESS CLUB TERMS & VIP DROP PASSCODES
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
                  <span>CREATING CREDENTIALS...</span>
                </>
              ) : (
                <>
                  <span>CREATE ACCOUNT & UNLOCK 10% VOUCHER</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Footer switch */}
          <div className="text-center pt-5 mt-4 font-mono text-xs text-reckless-muted border-t border-white/10">
            <span>ALREADY A MEMBER? </span>
            <button
              onClick={() => onNavigate('login')}
              className="text-reckless-acid font-bold hover:underline ml-1"
            >
              SIGN IN
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
