import React, { useState } from 'react';
import { ArrowRight, Mail, KeyRound, Check, ShieldCheck, Copy, RefreshCw, Send, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { authService } from '../../services/authService';

interface ForgotPasswordPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigate }) => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [fromEmail, setFromEmail] = useState('reckless.fashion01@gmail.com');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setErrorMessage('');
    setIsLoading(true);
    try {
      const res = await authService.forgotPassword(email);
      setFromEmail(res.fromEmail || 'reckless.fashion01@gmail.com');
      setSent(true);
      showToast('Code Dispatched', `6-digit security code sent to ${email}`, 'success');
    } catch (err: any) {
      const msg = err.message || 'No account found with this email address.';
      setErrorMessage(msg);
      showToast('Account Not Found', msg, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Ambient Lighting & Backdrop Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-reckless-acid/8 rounded-full blur-[140px] animate-pulse-glow" />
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
                <span>SECURITY RECOVERY</span>
              </div>
              <h1 className="font-bebas text-3xl sm:text-4xl uppercase text-white tracking-wider leading-none">
                RECOVER ACCESS
              </h1>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider mt-1.5">
                We will dispatch a 6-digit cipher code to your email
              </p>
            </div>
          </div>

          {errorMessage && (
            <div className="p-3.5 bg-red-950/80 border border-red-500/70 text-red-200 font-mono text-xs backdrop-blur-md mt-4 animate-fade-in">
              <strong>ERROR:</strong> {errorMessage}
            </div>
          )}

          {sent ? (
            <div className="space-y-5 pt-4 font-mono text-xs animate-fade-in">
              {/* Success Dispatched Banner with Rotating Radar */}
              <div className="p-5 bg-black/60 border border-reckless-acid/50 text-white space-y-3 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="relative w-8 h-8 rounded-full border border-reckless-acid flex items-center justify-center shrink-0">
                    <span className="w-2 h-2 rounded-full bg-reckless-acid animate-ping" />
                    <Send className="w-3.5 h-3.5 text-reckless-acid" />
                  </div>
                  <div>
                    <span className="font-display font-bold text-sm tracking-wider text-reckless-acid uppercase block">
                      6-DIGIT CODE DISPATCHED
                    </span>
                    <span className="text-[10px] text-reckless-muted block">
                      Sent from {fromEmail}
                    </span>
                  </div>
                </div>
                <p className="text-reckless-muted text-xs leading-relaxed border-t border-white/10 pt-2.5">
                  Check your inbox for <span className="text-white font-bold underline">{email}</span>. Copy the 6-digit code and proceed to rotate the verification dial.
                </p>
              </div>

              <button
                onClick={() => onNavigate('reset-password', { email })}
                className="w-full streetwear-btn-primary py-4 text-xs flex items-center justify-center gap-2 group shadow-2xl relative overflow-hidden"
              >
                <span>ENTER CIPHER CODE & ROTATE DIAL</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>

              <button
                onClick={() => setSent(false)}
                className="w-full streetwear-btn-outline py-2.5 text-xs text-center block text-reckless-muted hover:text-white"
              >
                TRY A DIFFERENT EMAIL
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 pt-4 font-mono text-xs">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px] tracking-wider">
                  REGISTERED ACCOUNT EMAIL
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

              <button
                type="submit"
                disabled={isLoading}
                className="w-full streetwear-btn-primary py-4 text-xs flex items-center justify-center gap-2.5 group mt-3 shadow-2xl relative overflow-hidden"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-reckless-black" />
                    <span>DISPATCHING SECURITY CIPHER...</span>
                  </>
                ) : (
                  <>
                    <span>SEND 6-DIGIT CODE</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('login')}
                className="w-full streetwear-btn-outline py-3 text-xs text-center block text-reckless-muted hover:text-white"
              >
                BACK TO LOGIN
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
