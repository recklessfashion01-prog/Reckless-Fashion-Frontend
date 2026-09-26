import React, { useState, useEffect } from 'react';
import { PackageSearch, Search, Truck, MapPin, Phone, ShieldCheck, AlertCircle } from 'lucide-react';
import { OrderTimeline } from '../../components/customer/OrderTimeline';
import { useOrders } from '../../context/OrderContext';
import { Order } from '../../types/order';

interface OrderTrackingPageProps {
  initialOrderId?: string;
  onNavigate: (page: string, params?: any) => void;
}

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  initialOrderId = 'RC-10254',
  onNavigate,
}) => {
  const { trackOrder, getOrderById } = useOrders();

  const [orderNumber, setOrderNumber] = useState(initialOrderId);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<Order | undefined>(undefined);
  const [hasSearched, setHasSearched] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (initialOrderId) {
      const match = getOrderById(initialOrderId);
      if (match) {
        setSearchedOrder(match);
        setHasSearched(true);
      }
    }
  }, [initialOrderId, getOrderById]);

  const handleTrackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderNumber.trim()) return;

    setIsLoading(true);
    const result = await trackOrder(orderNumber.trim(), phoneNumber.trim());
    setSearchedOrder(result);
    setHasSearched(true);
    setIsLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-white/10 pb-6 text-center space-y-2">
        <div className="flex items-center justify-center gap-2 text-xs font-mono text-reckless-acid uppercase">
          <Truck className="w-4 h-4" />
          <span>REAL-TIME COURIER DISPATCH</span>
        </div>
        <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
          TRACK YOUR SHIPMENT
        </h1>
        <p className="font-mono text-xs text-reckless-muted max-w-md mx-auto uppercase">
          Enter your Order Number and phone number to monitor verification, packing, and courier delivery status.
        </p>
      </div>

      {/* Tracking Input Form */}
      <div className="bg-reckless-dark border border-white/15 p-6 sm:p-8 shadow-2xl space-y-4">
        <form onSubmit={handleTrackSubmit} className="space-y-4 font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">ORDER NUMBER *</label>
              <input
                type="text"
                required
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value.toUpperCase())}
                placeholder="e.g. RC-10254"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-3 text-sm font-bold uppercase text-white placeholder-white/30 focus:outline-none focus:border-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">PHONE NUMBER (OPTIONAL)</label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="010XXXXXXXX"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-3 text-sm font-bold text-white placeholder-white/30 focus:outline-none focus:border-white"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full streetwear-btn-primary py-3.5 text-xs flex items-center justify-center gap-2 uppercase tracking-widest"
          >
            <Search className="w-4 h-4" />
            <span>{isLoading ? 'SEARCHING TRACKING SERVER...' : 'TRACK SHIPMENT'}</span>
          </button>
        </form>

        <div className="flex items-center justify-center gap-2 pt-2 font-mono text-[11px] text-reckless-muted">
          <span>Demo Orders available:</span>
          <button onClick={() => setOrderNumber('RC-10254')} className="text-reckless-acid underline font-bold">#RC-10254</button>
          <span>•</span>
          <button onClick={() => setOrderNumber('RC-10253')} className="text-reckless-acid underline font-bold">#RC-10253</button>
          <span>•</span>
          <button onClick={() => setOrderNumber('RC-10250')} className="text-reckless-acid underline font-bold">#RC-10250</button>
        </div>
      </div>

      {/* Result Display */}
      {hasSearched && (
        <>
          {searchedOrder ? (
            <div className="space-y-8 animate-fade-in">
              {/* Timeline Component */}
              <OrderTimeline order={searchedOrder} />

              {/* Order Info & Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
                {/* Delivery Info */}
                <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
                  <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2">
                    DESTINATION & RECIPIENT
                  </h3>
                  <div className="space-y-1.5 text-reckless-muted">
                    <span className="text-white font-bold block">{searchedOrder.shippingAddress.fullName}</span>
                    <span>{searchedOrder.shippingAddress.phoneNumber}</span>
                    <p className="text-reckless-offwhite pt-1">
                      {searchedOrder.shippingAddress.governorate} — {searchedOrder.shippingAddress.city}, {searchedOrder.shippingAddress.fullAddress}
                    </p>
                    {searchedOrder.shippingAddress.notes && (
                      <p className="text-[11px] text-reckless-muted italic">
                        Note: "{searchedOrder.shippingAddress.notes}"
                      </p>
                    )}
                  </div>
                </div>

                {/* Pricing Info */}
                <div className="bg-reckless-card border border-white/10 p-6 space-y-4">
                  <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-2">
                    CASH ON DELIVERY SUMMARY
                  </h3>
                  <div className="space-y-1.5 text-reckless-muted">
                    <div className="flex justify-between">
                      <span>Items Subtotal:</span>
                      <span className="text-white">{searchedOrder.subtotal} EGP</span>
                    </div>
                    {searchedOrder.discountAmount > 0 && (
                      <div className="flex justify-between text-reckless-acid">
                        <span>Discount ({searchedOrder.couponCode}):</span>
                        <span>-{searchedOrder.discountAmount} EGP</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Shipping Fee:</span>
                      <span className="text-white">
                        {searchedOrder.shippingFee === 0 ? 'FREE' : `${searchedOrder.shippingFee} EGP`}
                      </span>
                    </div>
                    <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-bold text-white">
                      <span>TOTAL COLLECTED:</span>
                      <span className="text-reckless-acid text-base">{searchedOrder.total} EGP</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-12 border border-white/10 bg-reckless-card text-center font-mono text-xs text-reckless-muted space-y-3">
              <AlertCircle className="w-8 h-8 text-reckless-red mx-auto" />
              <h3 className="font-display font-bold text-lg text-white uppercase">ORDER NOT FOUND</h3>
              <p>No order matching #{orderNumber} found in our records. Please double-check your order number.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};
