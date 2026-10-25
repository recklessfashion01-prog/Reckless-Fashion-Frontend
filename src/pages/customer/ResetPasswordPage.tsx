import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, Lock, Check, KeyRound, Mail, ShieldAlert, ShieldCheck, Sparkles, RefreshCw, Unlock } from 'lucide-react';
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
  const [activeDigitIndex, setActiveDigitIndex] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);

  // Focus hidden input on initial render
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Format code digits array of length 6
  const cleanCode = code.replace(/\D/g, '').slice(0, 6);
  const codeDigits = Array.from({ length: 6 }, (_, i) => cleanCode[i] || '');
  const isCodeComplete = cleanCode.length === 6;

  // Rotation degrees for vault dial: 60 degrees per digit entered
  const rotationDeg = cleanCode.length * 60;

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value.replace(/\D/g, '').slice(0, 6);
    setCode(rawVal);
    setActiveDigitIndex(Math.min(rawVal.length, 5));
  };

  const handleDigitBoxClick = (index: number) => {
    setActiveDigitIndex(index);
    if (inputRef.current) {
      inputRef.current.focus();
      inputRef.current.setSelectionRange(cleanCode.length, cleanCode.length);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (cleanCode.length !== 6) {
      setErrorMessage('Please enter the full 6-digit email verification code.');
      showToast('Missing Code', 'Please enter the full 6-digit code.', 'warning');
      if (inputRef.current) inputRef.current.focus();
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
      await authService.resetPassword(email, cleanCode, newPassword);
      setCompleted(true);
      showToast('Password Updated', 'Your account credentials have been re-encrypted and updated.', 'success');
    } catch (err: any) {
      const msg = err.message || 'Invalid or expired verification code. Please check your email.';
      setErrorMessage(msg);
      showToast('Verification Failed', msg, 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-16 relative overflow-hidden">
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-reckless-acid/8 rounded-full blur-[140px] animate-pulse-glow" />
        <div className="absolute bottom-10 left-1/4 w-[350px] h-[350px] bg-white/5 rounded-full blur-[120px]" />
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
          <div className="text-center space-y-4 pb-2">
            <div className="w-20 h-20 mx-auto flex items-center justify-center p-2.5 bg-white/[0.04] border border-white/20 backdrop-blur-md shadow-[0_0_25px_rgba(255,255,255,0.08)] group hover:border-reckless-acid/60 transition-all duration-300">
              <img
                src="/reckless-symbol-white.png"
                alt="RECKLESS"
                className="h-full w-full object-contain filter drop-shadow-[0_0_12px_rgba(255,255,255,0.3)] group-hover:scale-105 group-hover:drop-shadow-[0_0_16px_rgba(216,255,0,0.4)] transition-all duration-300 select-none"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-black/60 border border-white/10 text-reckless-muted font-mono text-[10px] uppercase tracking-widest mb-1.5">
                <span className="w-1.5 h-1.5 bg-reckless-acid rounded-full animate-ping" />
                <span>SECURITY PROTOCOL 01</span>
              </div>
              <h1 className="font-bebas text-3xl sm:text-4xl uppercase text-white tracking-wider leading-none">
                RESET ACCESS CIPHER
              </h1>
              <p className="font-mono text-xs text-reckless-muted uppercase tracking-wider mt-1.5">
                Rotate code dial and re-encrypt your password
              </p>
            </div>
          </div>

          {/* Error Banner */}
          {errorMessage && (
            <div className="p-3.5 bg-red-950/80 border border-red-500/70 text-red-200 font-mono text-xs flex items-start gap-2.5 backdrop-blur-md animate-fade-in mt-4">
              <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>
                <strong className="block uppercase tracking-wider">CIPHER REJECTED</strong>
                <span>{errorMessage}</span>
              </div>
            </div>
          )}

          {completed ? (
            /* COMPLETED CELEBRATION VIEW */
            <div className="space-y-6 pt-6 text-center font-mono text-xs animate-fade-in">
              <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                {/* Rotating Victory Halo */}
                <div className="absolute inset-0 rounded-full border-2 border-dashed border-reckless-acid/70 animate-spin-slow" />
                <div className="absolute inset-2 rounded-full border border-white/20 animate-spin-reverse-slow" />
                <div className="w-18 h-18 rounded-full bg-reckless-acid/10 border border-reckless-acid backdrop-blur-xl flex items-center justify-center shadow-[0_0_30px_rgba(216,255,0,0.4)]">
                  <Check className="w-9 h-9 text-reckless-acid animate-digit-bounce" />
                </div>
              </div>

              <div className="p-5 bg-black/60 border border-reckless-acid/50 text-white space-y-2 backdrop-blur-md">
                <span className="font-display font-bold text-sm tracking-wider text-reckless-acid flex items-center justify-center gap-2 uppercase">
                  <Sparkles className="w-4 h-4" /> PASSWORD RE-ENCRYPTED
                </span>
                <p className="text-reckless-muted text-xs leading-relaxed">
                  Your security credentials have been updated in the RECKLESS encrypted ledger. Your previous access tokens have been revoked.
                </p>
              </div>

              <button
                onClick={() => onNavigate('login')}
                className="w-full streetwear-btn-primary py-4 text-xs flex items-center justify-center gap-2 shadow-2xl group"
              >
                <span>PROCEED TO SIGN IN</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>
          ) : (
            /* RESET FORM VIEW WITH ROTATING VAULT CODE ANIMATION */
            <form onSubmit={handleSubmit} className="space-y-6 pt-4 font-mono text-xs">
              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="text-reckless-muted text-[11px] uppercase tracking-wider">
                  ACCOUNT EMAIL ADDRESS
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

              {/* ------------------------------------------------------------- */}
              {/* THE ROTATING GLASS SECURITY CIPHER & CODE ENTRY */}
              {/* ------------------------------------------------------------- */}
              <div className="p-5 sm:p-6 bg-black/60 border border-white/15 backdrop-blur-xl space-y-5 relative overflow-hidden group">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-2 text-reckless-acid text-xs">
                    <KeyRound className="w-3.5 h-3.5" />
                    <span className="font-bold tracking-wider uppercase">6-DIGIT SECURITY CIPHER</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('forgot-password')}
                    className="text-[10px] text-reckless-muted hover:text-reckless-acid underline uppercase transition-colors"
                  >
                    RESEND CODE
                  </button>
                </div>

                {/* VISUAL ROTATING VAULT CIPHER DIAL */}
                <div className="relative w-32 h-32 mx-auto flex items-center justify-center py-2 select-none">
                  {/* Outer Orbit 1: Slow rotating dashed ring */}
                  <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-spin-slow pointer-events-none" />

                  {/* Outer Orbit 2: Reverse rotating technical neon tick ring */}
                  <div className="absolute inset-1.5 rounded-full border border-reckless-acid/20 animate-spin-reverse-slow pointer-events-none" />

                  {/* Dynamic Rotating Lock Mechanism: Rotates 60deg per entered digit! */}
                  <div
                    className="absolute inset-3 rounded-full border-2 border-white/30 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                    style={{ transform: `rotate(${rotationDeg}deg)` }}
                  >
                    {/* Dial pointer pip */}
                    <div className="absolute -top-1.5 w-3 h-3 rounded-full bg-reckless-acid shadow-[0_0_12px_#d8ff00]" />
                    <div className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-white/40" />
                    <div className="absolute -left-1 w-1.5 h-1.5 rounded-full bg-white/40" />
                    <div className="absolute -right-1 w-1.5 h-1.5 rounded-full bg-white/40" />
                  </div>

                  {/* Frosted Glass Vault Center Badge */}
                  <div className={`relative w-20 h-20 rounded-full dark-glass border flex flex-col items-center justify-center shadow-[0_8px_32px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-500 ${
                    isCodeComplete
                      ? 'border-reckless-acid shadow-[0_0_25px_rgba(216,255,0,0.35)] scale-105'
                      : 'border-white/25 group-hover:border-white/40'
                  }`}>
                    {isCodeComplete ? (
                      <ShieldCheck className="w-7 h-7 text-reckless-acid animate-digit-bounce" />
                    ) : (
                      <div className="relative">
                        <Lock className="w-6 h-6 text-reckless-offwhite transition-transform duration-300" />
                        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-reckless-acid animate-pulse" />
                      </div>
                    )}
                    <span className="text-[8px] font-mono tracking-widest text-reckless-muted mt-1 uppercase">
                      {cleanCode.length}/6 BITS
                    </span>
                  </div>
                </div>

                {/* 6-BOX FROSTED GLASS OTP MATRIX */}
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2 sm:gap-3">
                    {codeDigits.map((digit, idx) => {
                      const hasValue = digit !== '';
                      const isCurrent = idx === cleanCode.length && cleanCode.length < 6;

                      return (
                        <div
                          key={idx}
                          onClick={() => handleDigitBoxClick(idx)}
                          className={`w-11 sm:w-12 h-14 rounded-none cursor-pointer flex flex-col items-center justify-center font-mono font-black text-xl transition-all duration-300 relative select-none ${
                            hasValue
                              ? 'bg-reckless-acid/10 border-2 border-reckless-acid text-reckless-acid shadow-[0_0_18px_rgba(216,255,0,0.3)] scale-105'
                              : isCurrent
                              ? 'bg-white/10 border-2 border-white text-white shadow-[0_0_12px_rgba(255,255,255,0.2)] animate-pulse'
                              : 'bg-black/60 border border-white/20 text-white/40 hover:border-white/40'
                          }`}
                        >
                          {/* Top tick mark */}
                          <span className={`absolute top-1 left-1.5 w-1 h-1 ${hasValue ? 'bg-reckless-acid' : 'bg-white/20'}`} />

                          {/* Digit or Placeholder */}
                          <span className={hasValue ? 'animate-digit-bounce' : 'opacity-30'}>
                            {digit || '•'}
                          </span>

                          {/* Active bottom line */}
                          {isCurrent && (
                            <span className="absolute bottom-1 w-4 h-0.5 bg-reckless-acid animate-pulse" />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Hidden Accessible Real Input that syncs keyboard events */}
                  <div className="relative h-0 overflow-hidden">
                    <input
                      ref={inputRef}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      autoComplete="one-time-code"
                      value={code}
                      onChange={handleCodeChange}
                      maxLength={6}
                      aria-label="6-Digit Verification Code"
                      className="opacity-0 absolute -top-96"
                    />
                  </div>

                  <p className="text-[10px] text-center text-reckless-muted font-mono uppercase tracking-wider">
                    {isCodeComplete ? (
                      <span className="text-reckless-acid font-bold">✓ 6 DIGITS ENTERED — CIPHER LOCKED</span>
                    ) : (
                      <span>Click boxes or type your 6-digit email code</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Password Fields */}
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-reckless-muted text-[11px] uppercase tracking-wider">
                    NEW SECURE PASSWORD
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Minimum 6 characters"
                      className="w-full glass-input px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                    />
                    <Lock className="w-4 h-4 text-reckless-muted absolute right-3.5 top-3 pointer-events-none" />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-reckless-muted text-[11px] uppercase tracking-wider">
                    CONFIRM NEW PASSWORD
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat new password"
                      className="w-full glass-input px-3.5 py-2.5 text-xs text-white placeholder-white/30 focus:outline-none"
                    />
                    <Lock className="w-4 h-4 text-reckless-muted absolute right-3.5 top-3 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3 pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full streetwear-btn-primary py-4 text-xs flex items-center justify-center gap-2.5 group shadow-2xl relative overflow-hidden"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-reckless-black" />
                      <span>RE-ENCRYPTING CIPHER...</span>
                    </>
                  ) : (
                    <>
                      <span>UPDATE PASSWORD</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('login')}
                  className="w-full streetwear-btn-outline py-3 text-xs text-center block text-reckless-muted hover:text-white"
                >
                  CANCEL AND RETURN TO LOGIN
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
