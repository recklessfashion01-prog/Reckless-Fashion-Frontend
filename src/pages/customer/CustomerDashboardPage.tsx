import React, { useState } from 'react';
import { CustomerNav } from '../../components/customer/CustomerNav';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useStore } from '../../context/StoreContext';
import { UpdateOrderContactModal } from '../../components/customer/UpdateOrderContactModal';
import { WhatsAppIcon } from '../../components/common/WhatsAppIcon';
import { Package, Heart, MapPin, ArrowRight, Truck, Clock, Sparkles, Star, AlertTriangle, MessageSquare } from 'lucide-react';
import { Order } from '../../types/order';

interface CustomerDashboardPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerDashboardPage: React.FC<CustomerDashboardPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const { orders } = useOrders();
  const { wishlist } = useStore();

  const [selectedFailedOrder, setSelectedFailedOrder] = useState<Order | null>(null);

  const userOrders = orders.filter(
    (o) => o.userId === user?.id || (user?.phone && o.customerPhone === user.phone) || (user?.email && o.customerEmail === user.email)
  );

  const activeOrders = userOrders.filter((o) => o.orderStatus !== 'Delivered' && o.orderStatus !== 'Cancelled');
  const deliveredOrders = userOrders.filter((o) => o.orderStatus === 'Delivered');
  const failedOrders = userOrders.filter((o) => o.orderStatus === 'Cancelled' || o.orderStatus === 'Failed Delivery');
  const hasFailedOrders = failedOrders.length > 0;
  const latestFailedOrder = failedOrders[0];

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
          {/* Failed / Cancelled Delivery Alert Banner */}
          {hasFailedOrders && latestFailedOrder && (
            <div className="p-5 bg-red-950/40 border-2 border-red-500 rounded text-white font-mono text-xs space-y-3.5 shadow-2xl animate-fade-in">
              <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-red-600 rounded shrink-0 mt-0.5">
                    <AlertTriangle className="w-5 h-5 text-white" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-red-400 uppercase text-sm">
                        ⚠️ DELIVERY NOTICE: ORDER #{latestFailedOrder.id} WAS {latestFailedOrder.orderStatus.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-200 text-xs leading-relaxed">
                      Your order could not be delivered due to reachability or address issues. You cannot place a new order until your contact data is verified.
                    </p>
                    <p className="text-gray-400 text-[11px]">
                      Please update your active phone number and delivery address below to re-dispatch or enable new orders.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap sm:flex-nowrap gap-2 shrink-0">
                  <button
                    onClick={() => setSelectedFailedOrder(latestFailedOrder)}
                    className="bg-white hover:bg-reckless-offwhite text-black font-bold px-4 py-2.5 rounded text-xs uppercase transition-colors"
                  >
                    UPDATE DATA
                  </button>
                  <a
                    href={`https://wa.me/201041284366?text=${encodeURIComponent(`Hello RECKLESS Support, my order #${latestFailedOrder.id} was ${latestFailedOrder.orderStatus.toLowerCase()}. I would like to update my information.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold px-4 py-2.5 rounded text-xs inline-flex items-center gap-1.5 uppercase transition-colors"
                  >
                    <WhatsAppIcon variant="monochrome" className="w-3.5 h-3.5 fill-black" />
                    <span>WHATSAPP</span>
                  </a>
                </div>
              </div>
            </div>
          )}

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
                {userOrders.slice(0, 3).map((order) => {
                  const isFailed = order.orderStatus === 'Cancelled' || order.orderStatus === 'Failed Delivery';
                  return (
                    <div key={order.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-white">ORDER #{order.id}</span>
                          <span className={`stamp-badge ${isFailed ? 'border-red-500/50 text-red-400 bg-red-950/30' : 'border-white/20 text-reckless-acid'} text-[10px]`}>
                            {order.orderStatus}
                          </span>
                        </div>
                        <p className="text-reckless-muted text-[11px]">
                          {order.items.length} items • Total: {order.total} EGP (Cash on Delivery)
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        {isFailed && (
                          <button
                            onClick={() => setSelectedFailedOrder(order)}
                            className="px-3 py-1.5 bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] transition-colors uppercase"
                          >
                            UPDATE INFO
                          </button>
                        )}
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
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal for updating contact info */}
      {selectedFailedOrder && (
        <UpdateOrderContactModal
          order={selectedFailedOrder}
          isOpen={true}
          onClose={() => setSelectedFailedOrder(null)}
        />
      )}
    </div>
  );
};
