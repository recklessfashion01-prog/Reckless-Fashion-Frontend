import React from 'react';
import { CustomerNav } from '../../components/customer/CustomerNav';
import { OrderTimeline } from '../../components/customer/OrderTimeline';
import { useOrders } from '../../context/OrderContext';
import { ArrowLeft, Package, MapPin, Truck, ShieldCheck, Printer } from 'lucide-react';

interface CustomerOrderDetailPageProps {
  orderId: string;
  onNavigate: (page: string, params?: any) => void;
}

export const CustomerOrderDetailPage: React.FC<CustomerOrderDetailPageProps> = ({
  orderId,
  onNavigate,
}) => {
  const { getOrderById } = useOrders();
  const order = getOrderById(orderId);

  if (!order) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center font-mono text-xs text-reckless-muted">
        <p>ORDER #{orderId} NOT FOUND</p>
        <button onClick={() => onNavigate('customer-orders')} className="streetwear-btn-primary py-2 px-4 text-xs mt-4">
          BACK TO ORDERS
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <button
            onClick={() => onNavigate('customer-orders')}
            className="flex items-center gap-1.5 font-mono text-xs text-reckless-acid hover:underline uppercase mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>BACK TO ALL ORDERS</span>
          </button>
          <div className="flex items-center gap-3">
            <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
              ORDER #{order.id}
            </h1>
            <span className="stamp-badge border-reckless-acid/60 text-reckless-acid bg-black">
              {order.orderStatus}
            </span>
          </div>
          <span className="font-mono text-xs text-reckless-muted mt-1 block">
            Placed on {order.createdAt} • Cash on Delivery ({order.paymentStatus})
          </span>
        </div>

        <button
          onClick={() => window.print()}
          className="streetwear-btn-outline py-2.5 px-4 text-xs flex items-center gap-2 self-start sm:self-auto"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>PRINT INVOICE</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <CustomerNav currentPage="customer-orders" onNavigate={onNavigate} />
        </div>

        <div className="lg:col-span-9 space-y-8">
          {/* Tracking Timeline Component */}
          <OrderTimeline order={order} />

          {/* Items & Shipping Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
            {/* Delivery Destination */}
            <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-reckless-acid" />
                <span>SHIPPING DESTINATION</span>
              </h3>
              <div className="space-y-1.5 text-reckless-muted">
                <span className="text-white font-bold block">{order.shippingAddress.fullName}</span>
                <span>Phone: {order.shippingAddress.phoneNumber}</span>
                <p className="text-reckless-offwhite pt-1">
                  {order.shippingAddress.governorate} — {order.shippingAddress.city}, {order.shippingAddress.fullAddress}
                </p>
                {order.shippingAddress.apartmentFloor && <p>{order.shippingAddress.apartmentFloor}</p>}
                {order.customerNotes && (
                  <p className="text-reckless-muted italic pt-1">Note: "{order.customerNotes}"</p>
                )}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-reckless-acid" />
                <span>PAYMENT BREAKDOWN (COD)</span>
              </h3>
              <div className="space-y-2 text-reckless-muted">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="text-white">{order.subtotal} EGP</span>
                </div>
                {order.discountAmount > 0 && (
                  <div className="flex justify-between text-reckless-acid">
                    <span>Discount ({order.couponCode}):</span>
                    <span>-{order.discountAmount} EGP</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping Fee (COD):</span>
                  <span className="text-white">
                    {order.shippingFee === 0 ? 'FREE' : `${order.shippingFee} EGP`}
                  </span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between text-base font-bold text-white font-display">
                  <span>TOTAL CASH PAYABLE:</span>
                  <span className="text-reckless-acid text-lg">{order.total} EGP</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items Table */}
          <div className="bg-reckless-card border border-white/10 p-6 space-y-4 font-mono text-xs">
            <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
              <Package className="w-4 h-4 text-reckless-acid" />
              <span>GARMENTS IN THIS ORDER ({order.items.length})</span>
            </h3>

            <div className="divide-y divide-white/5">
              {order.items.map((item) => (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-16 h-20 bg-black border border-white/10 shrink-0 overflow-hidden">
                      <img src={item.image} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4
                        onClick={() => onNavigate('product-detail', { slug: item.productSlug })}
                        className="font-display font-bold text-xs uppercase text-white hover:text-reckless-acid cursor-pointer"
                      >
                        {item.productName}
                      </h4>
                      <span className="text-[11px] text-reckless-muted block mt-0.5">
                        {item.color} • SIZE {item.size} • SKU: {item.sku}
                      </span>
                      <span className="text-xs font-bold text-white mt-1 block">
                        {item.unitPrice} EGP × {item.quantity}
                      </span>
                    </div>
                  </div>

                  <span className="font-bold text-white text-sm">{item.totalPrice} EGP</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
