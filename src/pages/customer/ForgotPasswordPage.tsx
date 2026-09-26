import React, { useState } from 'react';
import { ArrowRight, Mail, KeyRound, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface ForgotPasswordPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigate }) => {
  const { showToast } = useStore();
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    showToast('Reset Link Dispatched', `Password reset token sent to ${email}`, 'success');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8">
      <div className="bg-reckless-dark border border-white/20 p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-3">
          <img src="/image/Logoo1.png" alt="RECKLESS" className="h-12 w-auto object-contain mx-auto brightness-125" />
          <h1 className="font-bebas text-3xl uppercase text-white tracking-wider">
            RECOVER ACCESS
          </h1>
          <p className="font-mono text-xs text-reckless-muted uppercase">
            Enter your registered email to receive a password reset key
          </p>
        </div>

        {sent ? (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 bg-reckless-charcoal border border-reckless-acid/50 text-reckless-acid space-y-2">
              <span className="font-bold flex items-center gap-1.5 uppercase">
                <Check className="w-4 h-4" /> RESET INSTRUCTIONS DISPATCHED
              </span>
              <p className="text-white text-[11px] leading-relaxed">
                Check your inbox at <span className="underline font-bold">{email}</span> for your temporary security link.
              </p>
            </div>

            <button
              onClick={() => onNavigate('reset-password', { email })}
              className="w-full streetwear-btn-primary py-3 text-xs"
            >
              PROCEED TO ENTER NEW PASSWORD
            </button>

            <button
              onClick={() => onNavigate('login')}
              className="w-full streetwear-btn-outline py-2.5 text-xs text-center block"
            >
              BACK TO LOGIN
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">ACCOUNT EMAIL</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@reckless.eg"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-white"
              />
            </div>

            <button
              type="submit"
              className="w-full streetwear-btn-primary py-3.5 text-xs flex items-center justify-center gap-2 group"
            >
              <span>SEND RECOVERY CODE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="w-full streetwear-btn-outline py-2.5 text-xs text-center block"
            >
              BACK TO LOGIN
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
