import React from 'react';
import { useStore } from '../../context/StoreContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col space-y-3 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        let icon = <Info className="w-5 h-5 text-reckless-offwhite shrink-0" />;
        let borderClass = 'border-white/20';

        if (toast.type === 'success') {
          icon = <CheckCircle2 className="w-5 h-5 text-reckless-acid shrink-0" />;
          borderClass = 'border-reckless-acid/50';
        } else if (toast.type === 'error') {
          icon = <AlertCircle className="w-5 h-5 text-reckless-red shrink-0" />;
          borderClass = 'border-reckless-red/60';
        } else if (toast.type === 'warning') {
          icon = <AlertTriangle className="w-5 h-5 text-reckless-orange shrink-0" />;
          borderClass = 'border-reckless-orange/60';
        }

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 bg-reckless-dark/95 backdrop-blur-md border ${borderClass} shadow-2xl text-reckless-offwhite animate-fade-in transition-all`}
          >
            {icon}
            <div className="flex-1 min-w-0">
              <h5 className="font-display font-bold text-xs uppercase tracking-wider text-white">
                {toast.title}
              </h5>
              {toast.message && (
                <p className="font-mono text-xs text-reckless-muted mt-0.5 leading-snug">
                  {toast.message}
                </p>
              )}
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-reckless-muted hover:text-white transition-colors p-1"
              aria-label="Dismiss toast"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
