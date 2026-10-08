import React, { useState } from 'react';
import { ArrowRight, Lock, Check, KeyRound, Mail, ShieldAlert } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { authService } from '../../services/authService';

interface ResetPasswordPageProps {
  email?: string;
  code?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const ResetPasswordPage: React.FC<ResetPasswordPageProps> = ({
  email: initialEmail = '',
  code: initialCode = '',
  onNavigate,
}) => {
  const { showToast } = useStore();
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState(initialCode);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [completed, setCompleted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!code.trim() || code.trim().length !== 6) {
      setErrorMessage('Please provide the 6-digit verification code sent to your email.');
      showToast('Missing Code', 'Please enter the 6-digit code.', 'warning');
      return;
    }

    if (newPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      showToast('Password Short', 'Password must be at least 6 characters long.', 'warning');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('Passwords do not match.');
      showToast('Mismatch', 'Passwords do not match.', 'warning');
      return;
    }

    setIsLoading(true);
    try {
      await authService.resetPassword(email, code, newPassword);
      setCompleted(true);
      showToast('Password Updated', 'Your account password has been reset successfully in the database.', 'success');
    } catch (err: any) {
      const msg = err.message || 'Invalid or expired verification code. Please check your email.';
      setErrorMessage(msg);
      showToast('Verification Failed', msg, 'error');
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
              RESET PASSWORD
            </h1>
            <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider mt-1">
              Enter verification code sent from reckless.fashion01@gmail.com
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="p-3.5 bg-red-950/70 border border-red-500/60 text-red-200 font-mono text-xs">
            <strong>VERIFICATION ERROR:</strong> {errorMessage}
          </div>
        )}

        {completed ? (
          <div className="space-y-4 font-mono text-xs text-center">
            <div className="p-4 bg-reckless-charcoal border border-reckless-acid/50 text-reckless-acid space-y-2">
              <span className="font-bold flex items-center justify-center gap-1.5 uppercase">
                <Check className="w-4 h-4" /> PASSWORD RESET SUCCESSFUL
              </span>
              <p className="text-white text-[11px]">
                Your credentials have been securely updated in the database. You can now log into the underground.
              </p>
            </div>

            <button
              onClick={() => onNavigate('login')}
              className="w-full streetwear-btn-primary py-3.5 text-xs"
            >
              PROCEED TO SIGN IN
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">ACCOUNT EMAIL</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white"
                />
                <Mail className="w-4 h-4 text-reckless-muted absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-reckless-muted uppercase">6-DIGIT EMAIL VERIFICATION CODE</label>
                <button
                  type="button"
                  onClick={() => onNavigate('forgot-password')}
                  className="text-[10px] text-reckless-acid hover:underline"
                >
                  RESEND CODE?
                </button>
              </div>
              <div className="relative">
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="e.g. 849201"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-sm font-mono tracking-widest text-reckless-acid placeholder-white/20 focus:outline-none focus:border-reckless-acid"
                />
                <KeyRound className="w-4 h-4 text-reckless-muted absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">NEW PASSWORD</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white"
                />
                <Lock className="w-4 h-4 text-reckless-muted absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">CONFIRM NEW PASSWORD</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Repeat new password"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-white"
                />
                <Lock className="w-4 h-4 text-reckless-muted absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full streetwear-btn-primary py-3.5 text-xs flex items-center justify-center gap-2 group mt-2"
            >
              <span>{isLoading ? 'UPDATING SECURITY KEY...' : 'UPDATE PASSWORD'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('login')}
              className="w-full streetwear-btn-outline py-2.5 text-xs text-center block text-reckless-muted hover:text-white"
            >
              CANCEL AND RETURN TO LOGIN
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
