import React, { useEffect } from 'react';
import { CheckCircle2, Package, PhoneCall, ArrowRight, ShieldCheck, MapPin, Truck } from 'lucide-react';
import { Order } from '../../types/order';

interface OrderConfirmationPageProps {
  orderId?: string;
  order?: Order;
  onNavigate: (page: string, params?: any) => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  orderId = 'RC-10254',
  order,
  onNavigate,
}) => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      {/* Confirmation Header Banner */}
      <div className="bg-reckless-dark border border-white/20 p-8 sm:p-12 text-center space-y-6 relative overflow-hidden shadow-2xl">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-reckless-acid text-black flex items-center justify-center font-bold shadow-lg">
            <CheckCircle2 className="w-10 h-10" />
          </div>
        </div>

        <div className="space-y-2">
          <span className="font-mono text-xs text-reckless-acid uppercase tracking-widest font-bold block">
            CASH ON DELIVERY ORDER RECEIVED
          </span>
          <h1 className="font-bebas text-5xl sm:text-7xl uppercase text-white font-black tracking-wider leading-none">
            ORDER CONFIRMED
          </h1>
          <div className="inline-block p-2 bg-black border border-white/20 font-mono text-lg font-bold text-reckless-acid uppercase mt-2">
            ORDER #{orderId}
          </div>
        </div>

        <div className="max-w-md mx-auto p-4 bg-black/60 border border-white/10 text-xs font-mono text-reckless-offwhite space-y-2">
          <p className="font-bold text-white text-sm">
            Our team will contact you shortly to confirm your order.
          </p>
          <p className="text-reckless-muted text-[11px] leading-relaxed">
            Please keep your phone active at <span className="text-white font-bold">{order?.customerPhone || '010XXXXXXXX'}</span>. A confirmation agent will call you to verify your size and address before courier dispatch.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <button
            onClick={() => onNavigate('order-tracking', { orderId })}
            className="w-full sm:w-auto streetwear-btn-primary py-4 px-8 text-xs flex items-center justify-center gap-2"
          >
            <Truck className="w-4 h-4" />
            <span>TRACK ORDER TIMELINE</span>
          </button>

          <button
            onClick={() => onNavigate('shop')}
            className="w-full sm:w-auto streetwear-btn-outline py-4 px-8 text-xs"
          >
            CONTINUE SHOPPING
          </button>
        </div>
      </div>

      {/* Order Recap Details if available */}
      {order && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
          {/* Shipping & Payment Card */}
          <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-reckless-acid" />
              <span>DELIVERY & PAYMENT DETAILS</span>
            </h3>

            <div className="space-y-2 text-reckless-muted">
              <div>
                <span className="text-white font-bold block">{order.shippingAddress.fullName}</span>
                <span>{order.shippingAddress.phoneNumber}</span>
              </div>
              <p className="text-reckless-offwhite">
                {order.shippingAddress.governorate} — {order.shippingAddress.city}, {order.shippingAddress.fullAddress}
              </p>
              {order.shippingAddress.apartmentFloor && (
                <p>{order.shippingAddress.apartmentFloor}</p>
              )}
            </div>

            <div className="border-t border-white/10 pt-3 flex justify-between items-center text-sm font-bold text-white">
              <span>PAYMENT DUE:</span>
              <span className="text-reckless-acid text-base">{order.total} EGP (CASH)</span>
            </div>
          </div>

          {/* Items Summary Card */}
          <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
            <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2 flex items-center gap-2">
              <Package className="w-4 h-4 text-reckless-acid" />
              <span>ORDERED GARMENTS ({order.items.length})</span>
            </h3>

            <div className="space-y-3 max-h-48 overflow-y-auto divide-y divide-white/5 pr-1">
              {order.items.map((item) => (
                <div key={item.id} className="flex gap-3 pt-2 first:pt-0">
                  <div className="w-12 h-14 bg-black border border-white/10 shrink-0 overflow-hidden">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-bold text-xs uppercase text-white truncate">
                      {item.productName}
                    </h4>
                    <span className="text-[10px] text-reckless-muted block">
                      {item.color} / SIZE {item.size} • QTY: {item.quantity}
                    </span>
                    <span className="text-xs font-bold text-white mt-0.5 block">
                      {item.totalPrice} EGP
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
