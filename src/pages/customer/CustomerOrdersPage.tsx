import React, { useState } from 'react';
import { CustomerNav } from '../../components/customer/CustomerNav';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useInventory } from '../../context/InventoryContext';
import { ReviewFormModal } from '../../components/customer/ReviewFormModal';
import { UpdateOrderContactModal } from '../../components/customer/UpdateOrderContactModal';
import { WhatsAppIcon } from '../../components/common/WhatsAppIcon';
import { Package, Truck, ArrowRight, Star, Clock, CheckCircle2, AlertTriangle, MessageSquare } from 'lucide-react';
import { Order, OrderItem } from '../../types/order';

interface CustomerOrdersPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerOrdersPage: React.FC<CustomerOrdersPageProps> = ({ onNavigate }) => {
  const { orders } = useOrders();
  const { user } = useAuth();
  const { refreshProducts } = useInventory();

  const [selectedUpdateOrder, setSelectedUpdateOrder] = useState<Order | null>(null);

  const [reviewModalState, setReviewModalState] = useState<{
    isOpen: boolean;
    productId: string;
    productName: string;
    orderId: string;
  }>({
    isOpen: false,
    productId: '',
    productName: '',
    orderId: '',
  });

  const userOrders = orders.filter(
    (o) => o.userId === user?.id || (user?.phone && o.customerPhone === user.phone)
  );

  const handleOpenReview = (item: OrderItem, orderId: string) => {
    setReviewModalState({
      isOpen: true,
      productId: item.productId,
      productName: item.productName,
      orderId,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
            <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
            <span>/</span>
            <button onClick={() => onNavigate('customer-dashboard')} className="hover:text-white">ACCOUNT</button>
            <span>/</span>
            <span className="text-white">MY ORDERS</span>
          </div>
          <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
            ORDER HISTORY ({userOrders.length})
          </h1>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <CustomerNav currentPage="customer-orders" onNavigate={onNavigate} />
        </div>

        <div className="lg:col-span-9 space-y-6">
          {userOrders.length === 0 ? (
            <div className="p-16 border border-white/10 bg-reckless-card text-center font-mono text-xs text-reckless-muted space-y-4">
              <Package className="w-8 h-8 text-reckless-acid mx-auto" />
              <p>No orders in your history. Check out the latest DROP 01 capsule.</p>
              <button
                onClick={() => onNavigate('shop')}
                className="streetwear-btn-primary py-2.5 px-6 text-xs"
              >
                SHOP NEW ARRIVALS
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {userOrders.map((order) => {
                const isDelivered = order.orderStatus === 'Delivered';
                const isFailed = order.orderStatus === 'Cancelled' || order.orderStatus === 'Failed Delivery';

                return (
                  <div
                    key={order.id}
                    className={`bg-reckless-card border ${isFailed ? 'border-red-500/50' : 'border-white/10'} p-6 space-y-5 font-mono text-xs`}
                  >
                    {/* Failure / Cancelled Alert Banner inside Order Card */}
                    {isFailed && (
                      <div className="p-4 bg-red-950/40 border border-red-500/60 rounded flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-white">
                        <div className="flex items-center gap-2.5">
                          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                          <div>
                            <span className="text-red-400 font-bold uppercase text-xs block">
                              ATTENTION: ORDER {order.orderStatus.toUpperCase()}
                            </span>
                            <span className="text-[11px] text-gray-300">
                              Courier could not complete delivery. Please update your phone and address to unlock new orders or re-dispatch.
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => setSelectedUpdateOrder(order)}
                            className="bg-white hover:bg-reckless-offwhite text-black font-bold px-3 py-1.5 rounded text-[11px] uppercase transition-colors"
                          >
                            UPDATE INFO
                          </button>
                          <a
                            href={`https://wa.me/201041284366?text=${encodeURIComponent(`Hello RECKLESS Support, my order #${order.id} was ${order.orderStatus.toLowerCase()}. I would like to update my information.`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold px-3 py-1.5 rounded text-[11px] inline-flex items-center gap-1.5 uppercase transition-colors"
                          >
                            <WhatsAppIcon variant="monochrome" className="w-3.5 h-3.5 fill-black" />
                            <span>WHATSAPP</span>
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Order Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                      <div>
                        <div className="flex items-center gap-3">
                          <span className="font-display font-bold text-base uppercase text-white">
                            ORDER #{order.id}
                          </span>
                          <span className={`stamp-badge ${isFailed ? 'border-red-500/60 text-red-400 bg-red-950/30' : 'border-reckless-acid/50 text-reckless-acid bg-black'} text-[10px]`}>
                            {order.orderStatus}
                          </span>
                        </div>
                        <span className="text-[11px] text-reckless-muted mt-1 block">
                          Placed on {order.createdAt} • Cash on Delivery ({order.paymentStatus})
                        </span>
                      </div>

                      <div className="flex items-center gap-2 self-start sm:self-auto">
                        {isFailed && (
                          <button
                            onClick={() => setSelectedUpdateOrder(order)}
                            className="px-3.5 py-1.5 bg-red-600 hover:bg-red-500 text-white font-bold transition-colors uppercase"
                          >
                            UPDATE DATA
                          </button>
                        )}
                        <button
                          onClick={() => onNavigate('order-tracking', { orderId: order.id })}
                          className="px-3.5 py-1.5 border border-white/20 hover:border-white text-white transition-colors"
                        >
                          TRACK SHIPMENT
                        </button>
                        <button
                          onClick={() => onNavigate('customer-order-detail', { orderId: order.id })}
                          className="px-3.5 py-1.5 bg-white text-black font-bold hover:bg-reckless-offwhite transition-colors"
                        >
                          ORDER DETAILS
                        </button>
                      </div>
                    </div>

                    {/* Items in this order */}
                    <div className="space-y-3 divide-y divide-white/5">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-3 first:pt-0">
                          <div className="flex items-center gap-3">
                            <div className="w-14 h-16 bg-black border border-white/10 shrink-0 overflow-hidden">
                              <img src={item.image} alt="" className="w-full h-full object-cover" />
                            </div>
                            <div>
                              <h4
                                onClick={() => onNavigate('product-detail', { slug: item.productSlug })}
                                className="font-display font-bold text-xs uppercase text-white hover:text-reckless-acid cursor-pointer"
                              >
                                {item.productName}
                              </h4>
                              <span className="text-[11px] text-reckless-muted">
                                {item.color} • SIZE {item.size} • QTY: {item.quantity}
                              </span>
                              <div className="font-bold text-white mt-0.5">{item.totalPrice} EGP</div>
                            </div>
                          </div>

                          {/* Write Review action strictly available if order is Delivered */}
                          {isDelivered && (
                            <button
                              onClick={() => handleOpenReview(item, order.id)}
                              className="px-3 py-1.5 border border-reckless-acid/40 text-reckless-acid hover:bg-reckless-acid hover:text-black font-mono text-[11px] transition-colors flex items-center gap-1.5"
                            >
                              <Star className="w-3.5 h-3.5" />
                              <span>WRITE REVIEW</span>
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Summary footer */}
                    <div className="pt-3 border-t border-white/10 flex justify-between items-center">
                      <span className="text-reckless-muted uppercase">TOTAL DUE ON DELIVERY:</span>
                      <span className="text-base font-bold text-white font-display">{order.total} EGP</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Update Contact Info Modal */}
      {selectedUpdateOrder && (
        <UpdateOrderContactModal
          order={selectedUpdateOrder}
          isOpen={true}
          onClose={() => setSelectedUpdateOrder(null)}
        />
      )}

      {/* Review Modal */}
      <ReviewFormModal
        isOpen={reviewModalState.isOpen}
        onClose={() => setReviewModalState((prev) => ({ ...prev, isOpen: false }))}
        productId={reviewModalState.productId}
        productName={reviewModalState.productName}
        orderId={reviewModalState.orderId}
        onReviewSubmitted={async () => {
          await refreshProducts();
        }}
      />
    </div>
  );
};
