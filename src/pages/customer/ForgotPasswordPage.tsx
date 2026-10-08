import React, { useState } from 'react';
import { ArrowRight, Mail, KeyRound, Check, ShieldCheck, Copy, ExternalLink } from 'lucide-react';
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
    <div className="max-w-md mx-auto px-4 py-16 space-y-8">
      <div className="bg-reckless-dark border border-white/20 p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 mx-auto flex items-center justify-center p-2 rounded-2xl bg-white/5 border border-white/10 shadow-[0_0_25px_rgba(255,255,255,0.06)]">
            <img src="/reckless-symbol-white.png" alt="RECKLESS" className="h-full w-full object-contain filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
          </div>
          <div>
            <h1 className="font-bebas text-3xl uppercase text-white tracking-wider">
              RECOVER ACCESS
            </h1>
            <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider mt-1">
              Enter your email to receive a 6-digit security verification code
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="p-3.5 bg-red-950/60 border border-red-500/50 text-red-200 font-mono text-xs">
            <strong>ERROR:</strong> {errorMessage}
          </div>
        )}

        {sent ? (
          <div className="space-y-4 font-mono text-xs">
            {/* Success Dispatched Banner */}
            <div className="p-4 bg-reckless-charcoal border border-reckless-acid/50 text-reckless-acid space-y-2">
              <span className="font-bold flex items-center gap-1.5 uppercase">
                <Check className="w-4 h-4" /> 6-DIGIT CODE DISPATCHED VIA EMAIL
              </span>
              <p className="text-white text-[11px] leading-relaxed">
                We have generated and sent an automated verification code to <span className="underline font-bold text-reckless-acid">{email}</span> from <span className="font-bold text-white">{fromEmail}</span>.
              </p>
            </div>

            <div className="p-4 bg-black/70 border border-white/20 space-y-2 text-reckless-muted text-xs">
              <div className="flex items-center gap-2 text-white">
                <Mail className="w-4 h-4 text-reckless-acid" />
                <span className="font-bold uppercase text-[11px]">CHECK YOUR INBOX</span>
              </div>
              <p className="text-[11px] leading-relaxed">
                Open your email, copy the 6-digit code sent from <span className="text-white">{fromEmail}</span>, and click below to enter it and set your new password.
              </p>
            </div>

            <button
              onClick={() => onNavigate('reset-password', { email })}
              className="w-full streetwear-btn-primary py-3.5 text-xs flex items-center justify-center gap-2 group"
            >
              <span>ENTER VERIFICATION CODE & SET NEW PASSWORD</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setSent(false)}
              className="w-full streetwear-btn-outline py-2.5 text-xs text-center block text-reckless-muted hover:text-white"
            >
              TRY A DIFFERENT EMAIL
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">REGISTERED ACCOUNT EMAIL</label>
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

            <button
              type="submit"
              disabled={isLoading}
              className="w-full streetwear-btn-primary py-3.5 text-xs flex items-center justify-center gap-2 group"
            >
              <span>{isLoading ? 'VERIFYING & DISPATCHING...' : 'SEND 6-DIGIT CODE'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="w-full streetwear-btn-outline py-2.5 text-xs text-center block text-reckless-muted hover:text-white"
            >
              BACK TO LOGIN
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
