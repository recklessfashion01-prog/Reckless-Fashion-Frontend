import React from 'react';
import { CustomerNav } from '../../components/customer/CustomerNav';
import { useStore } from '../../context/StoreContext';
import { Bell, Check, Clock, Truck, Sparkles, AlertCircle } from 'lucide-react';

interface CustomerNotificationsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerNotificationsPage: React.FC<CustomerNotificationsPageProps> = ({ onNavigate }) => {
  const { notifications, markNotificationAsRead } = useStore();

  const customerNotifs = notifications.filter(
    (n) => n.targetRole === 'customer' || n.targetRole === 'all'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
            <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
            <span>/</span>
            <button onClick={() => onNavigate('customer-dashboard')} className="hover:text-white">ACCOUNT</button>
            <span>/</span>
            <span className="text-white">NOTIFICATIONS</span>
          </div>
          <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
            COMMUNITY ALERTS & UPDATES ({customerNotifs.length})
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <CustomerNav currentPage="customer-notifications" onNavigate={onNavigate} />
        </div>

        <div className="lg:col-span-9 space-y-4">
          {customerNotifs.length === 0 ? (
            <div className="p-16 border border-white/10 bg-reckless-card text-center font-mono text-xs text-reckless-muted space-y-3">
              <Bell className="w-8 h-8 text-reckless-acid mx-auto" />
              <p>You have no notifications yet. Drop alerts and order milestones will appear here.</p>
            </div>
          ) : (
            <div className="space-y-3 font-mono text-xs">
              {customerNotifs.map((n) => (
                <div
                  key={n.id}
                  onClick={() => markNotificationAsRead(n.id)}
                  className={`p-5 bg-reckless-card border transition-all flex items-start gap-4 ${
                    n.isRead ? 'border-white/10 opacity-75' : 'border-reckless-acid/60 bg-reckless-charcoal/40'
                  }`}
                >
                  <div className="mt-0.5 p-2 bg-black border border-white/15 text-reckless-acid shrink-0">
                    <Truck className="w-4 h-4" />
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="font-display font-bold text-xs uppercase text-white">
                        {n.title}
                      </h4>
                      <span className="text-[10px] text-reckless-muted">{n.timestamp}</span>
                    </div>
                    <p className="text-reckless-offwhite text-[11px] leading-relaxed">
                      {n.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
