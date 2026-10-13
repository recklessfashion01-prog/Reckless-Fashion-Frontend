import React from 'react';
import { AdminLayout } from '../../components/admin/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { Bell, AlertTriangle, ShoppingBag, Star, Check, Heart } from 'lucide-react';

interface AdminNotificationsPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const AdminNotificationsPage: React.FC<AdminNotificationsPageProps> = ({ onNavigate }) => {
  const { notifications, markNotificationAsRead } = useStore();

  const adminNotifs = notifications.filter(
    (n) => n.targetRole === 'admin' || n.targetRole === 'all'
  );

  return (
    <AdminLayout
      currentPage="admin-notifications"
      onNavigate={onNavigate}
      title="SYSTEM ALERTS & NOTIFICATIONS"
      subtitle="LIVE LOG OF HIGH-VALUE ORDERS, LOW STOCK WARNINGS & INTAKE"
    >
      <div className="space-y-4 font-mono text-xs">
        {adminNotifs.length === 0 ? (
          <div className="p-12 border border-white/10 bg-reckless-card text-center text-reckless-muted">
            No system notifications currently queued.
          </div>
        ) : (
          adminNotifs.map((n) => {
            let icon = <Bell className="w-4 h-4 text-reckless-acid" />;
            if (n.type === 'Low Stock') icon = <AlertTriangle className="w-4 h-4 text-reckless-orange" />;
            if (n.type === 'New Order') icon = <ShoppingBag className="w-4 h-4 text-reckless-acid" />;
            if (n.type === 'Customer Favorite') icon = <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />;

            return (
              <div
                key={n.id}
                onClick={() => {
                  markNotificationAsRead(n.id);
                  if (n.link) onNavigate(n.link);
                }}
                className={`p-5 bg-reckless-card border transition-all cursor-pointer flex items-start gap-4 ${
                  n.isRead ? 'border-white/10 opacity-70' : 'border-reckless-acid/60 bg-reckless-charcoal/40'
                }`}
              >
                <div className="p-2 bg-black border border-white/10 shrink-0 mt-0.5">{icon}</div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex justify-between items-start">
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
            );
          })
        )}
      </div>
    </AdminLayout>
  );
};
