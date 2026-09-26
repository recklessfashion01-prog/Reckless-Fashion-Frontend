import React, { useState } from 'react';
import { ArrowRight, Lock, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface ResetPasswordPageProps {
  email?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const ResetPasswordPage: React.FC<ResetPasswordPageProps> = ({ email = '', onNavigate }) => {
  const { showToast } = useStore();
  const [token, setToken] = useState('RC-88492');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [completed, setCompleted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      showToast('Mismatch', 'Passwords do not match.', 'warning');
      return;
    }

    setCompleted(true);
    showToast('Password Updated', 'Your security key has been reset. Please sign in.', 'success');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 space-y-8">
      <div className="bg-reckless-dark border border-white/20 p-8 shadow-2xl space-y-6">
        <div className="text-center space-y-3">
          <img src="/image/Logoo1.png" alt="RECKLESS" className="h-12 w-auto object-contain mx-auto brightness-125" />
          <h1 className="font-bebas text-3xl uppercase text-white tracking-wider">
            RESET PASSWORD
          </h1>
          <p className="font-mono text-xs text-reckless-muted uppercase">
            Create a new heavy password for your account
          </p>
        </div>

        {completed ? (
          <div className="space-y-4 font-mono text-xs text-center">
            <div className="p-4 bg-reckless-charcoal border border-reckless-acid/50 text-reckless-acid space-y-2">
              <span className="font-bold flex items-center justify-center gap-1.5 uppercase">
                <Check className="w-4 h-4" /> PASSWORD RESET SUCCESSFUL
              </span>
              <p className="text-white text-[11px]">
                You can now log in with your updated credentials.
              </p>
            </div>

            <button
              onClick={() => onNavigate('login')}
              className="w-full streetwear-btn-primary py-3.5 text-xs"
            >
              PROCEED TO LOGIN
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">SECURITY RESET TOKEN</label>
              <input
                type="text"
                required
                value={token}
                onChange={(e) => setToken(e.target.value)}
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">NEW PASSWORD</label>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">CONFIRM NEW PASSWORD</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat new password"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white"
              />
            </div>

            <button
              type="submit"
              className="w-full streetwear-btn-primary py-3.5 text-xs flex items-center justify-center gap-2 group mt-2"
            >
              <span>UPDATE PASSWORD</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
