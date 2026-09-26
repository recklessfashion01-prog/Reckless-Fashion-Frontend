import React from 'react';
import { CustomerNav } from '../../components/customer/CustomerNav';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useStore } from '../../context/StoreContext';
import { Package, Heart, MapPin, ArrowRight, Truck, Clock, Sparkles, Star } from 'lucide-react';

interface CustomerDashboardPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerDashboardPage: React.FC<CustomerDashboardPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { orders } = useOrders();
  const { wishlist } = useStore();

  const userOrders = orders.filter(
    (o) => o.userId === user?.id || (user?.phone && o.customerPhone === user.phone)
  );

  const activeOrders = userOrders.filter((o) => o.orderStatus !== 'Delivered' && o.orderStatus !== 'Cancelled');
  const deliveredOrders = userOrders.filter((o) => o.orderStatus === 'Delivered');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
          <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
          <span>/</span>
          <span className="text-white">ACCOUNT DASHBOARD</span>
        </div>
        <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
          WELCOME BACK, {user?.name.split(' ')[0].toUpperCase() || 'MEMBER'}
        </h1>
        <p className="font-mono text-xs text-reckless-acid mt-1 uppercase">
          RECKLESS UNDERGROUND CLUB /// MEMBER SINCE {user?.createdAt || '2026'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sidebar Nav (3 cols) */}
        <div className="lg:col-span-3">
          <CustomerNav currentPage="customer-dashboard" onNavigate={onNavigate} />
        </div>

        {/* Dashboard Main Content (9 cols) */}
        <div className="lg:col-span-9 space-y-8">
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-reckless-card border border-white/10 p-5 font-mono space-y-1">
              <span className="text-reckless-muted text-xs uppercase flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-reckless-acid" /> ACTIVE SHIPMENTS
              </span>
              <span className="font-bebas text-3xl sm:text-4xl text-white font-bold block">
                {activeOrders.length}
              </span>
            </div>

            <div className="bg-reckless-card border border-white/10 p-5 font-mono space-y-1">
              <span className="text-reckless-muted text-xs uppercase flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-white" /> TOTAL ORDERS
              </span>
              <span className="font-bebas text-3xl sm:text-4xl text-white font-bold block">
                {userOrders.length}
              </span>
            </div>

            <div className="bg-reckless-card border border-white/10 p-5 font-mono space-y-1">
              <span className="text-reckless-muted text-xs uppercase flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-reckless-accent" /> SAVED PIECES
              </span>
              <span className="font-bebas text-3xl sm:text-4xl text-white font-bold block">
                {wishlist.length}
              </span>
            </div>

            <div className="bg-reckless-card border border-white/10 p-5 font-mono space-y-1">
              <span className="text-reckless-muted text-xs uppercase flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-reckless-acid" /> SAVED ADDRESSES
              </span>
              <span className="font-bebas text-3xl sm:text-4xl text-white font-bold block">
                {user?.addresses?.length || 2}
              </span>
            </div>
          </div>

          {/* Active Order Highlight if exists */}
          {activeOrders.length > 0 && (
            <div className="bg-reckless-dark border border-reckless-acid/40 p-6 space-y-4 font-mono text-xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2 text-reckless-acid font-bold">
                  <Truck className="w-4 h-4 animate-bounce" />
                  <span>ACTIVE SHIPMENT IN PROGRESS — #{activeOrders[0].id}</span>
                </div>
                <span className="text-reckless-muted">
                  PLACED ON {activeOrders[0].createdAt}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-reckless-muted uppercase block">STATUS</span>
                  <span className="font-display text-base font-bold text-white uppercase">
                    {activeOrders[0].orderStatus}
                  </span>
                  <p className="text-reckless-muted text-[11px] mt-0.5">
                    Estimated Delivery: {activeOrders[0].estimatedDelivery}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => onNavigate('order-tracking', { orderId: activeOrders[0].id })}
                    className="streetwear-btn-primary py-2.5 px-5 text-xs"
                  >
                    TRACK LIVE
                  </button>
                  <button
                    onClick={() => onNavigate('customer-order-detail', { orderId: activeOrders[0].id })}
                    className="streetwear-btn-outline py-2.5 px-4 text-xs"
                  >
                    VIEW ORDER
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Recent Orders Table */}
          <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3 font-mono text-xs">
              <span className="font-display font-bold text-sm uppercase text-white tracking-wider">
                RECENT ORDERS
              </span>
              <button
                onClick={() => onNavigate('customer-orders')}
                className="text-reckless-acid hover:underline uppercase"
              >
                VIEW ALL ORDERS
              </button>
            </div>

            {userOrders.length === 0 ? (
              <div className="py-8 text-center font-mono text-xs text-reckless-muted">
                No orders placed yet. Explore DROP 01 pieces now.
              </div>
            ) : (
              <div className="divide-y divide-white/5 font-mono text-xs">
                {userOrders.slice(0, 3).map((order) => (
                  <div key={order.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-white">ORDER #{order.id}</span>
                        <span className="stamp-badge border-white/20 text-[10px] text-reckless-acid">
                          {order.orderStatus}
                        </span>
                      </div>
                      <p className="text-reckless-muted text-[11px]">
                        {order.items.length} items • Total: {order.total} EGP (Cash on Delivery)
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onNavigate('order-tracking', { orderId: order.id })}
                        className="px-3 py-1.5 border border-white/20 hover:border-white text-[11px] text-white transition-colors"
                      >
                        TRACK
                      </button>
                      <button
                        onClick={() => onNavigate('customer-order-detail', { orderId: order.id })}
                        className="px-3 py-1.5 bg-white text-black font-bold text-[11px] hover:bg-reckless-offwhite transition-colors"
                      >
                        DETAILS
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
