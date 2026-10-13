import React, { useState } from 'react';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Tag,
  Check,
  Truck,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';

interface CartPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onNavigate }) => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    subtotal,
    shippingFee,
    grandTotal,
    amountForFreeShipping,
    freeShippingThreshold,
    appliedCoupon,
    discountAmount,
    applyCoupon,
    removeCoupon,
  } = useStore();
  const { orders } = useOrders();
  const { user } = useAuth();

  const failedOrders = orders.filter(
    (o) =>
      (o.userId === user?.id || (user?.phone && o.customerPhone === user.phone) || (user?.email && o.customerEmail === user.email)) &&
      (o.orderStatus === 'Cancelled' || o.orderStatus === 'Failed Delivery')
  );
  const hasFailedOrder = failedOrders.length > 0;
  const lastFailedOrder = failedOrders[0];

  const [couponCode, setCouponCode] = useState('');
  const [applying, setApplying] = useState(false);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setApplying(true);
    await applyCoupon(couponCode);
    setApplying(false);
  };

  const freeShippingProgress = Math.min(
    100,
    Math.round(((freeShippingThreshold - amountForFreeShipping) / freeShippingThreshold) * 100)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
            <button onClick={() => onNavigate('home')} className="hover:text-white">HOME</button>
            <span>/</span>
            <span className="text-white">SHOPPING BAG</span>
          </div>
          <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
            YOUR BAG ({cart.reduce((s, i) => s + i.quantity, 0)} ITEMS)
          </h1>
        </div>

        {cart.length > 0 && (
          <button
            onClick={clearCart}
            className="text-xs font-mono text-reckless-muted hover:text-reckless-red uppercase transition-colors self-start sm:self-auto"
          >
            CLEAR ENTIRE BAG
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="py-24 text-center space-y-4 border border-white/10 p-8 bg-reckless-card">
          <div className="w-16 h-16 border border-white/20 flex items-center justify-center mx-auto text-reckless-muted">
            <ShoppingBag className="w-8 h-8 opacity-40" />
          </div>
          <h2 className="font-display font-bold text-xl uppercase text-white">YOUR SHOPPING BAG IS EMPTY</h2>
          <p className="font-mono text-xs text-reckless-muted max-w-sm mx-auto">
            Explore our latest DROP 01 capsule pieces, heavy hoodies, boxy tees and cargo pants.
          </p>
          <button
            onClick={() => onNavigate('shop')}
            className="streetwear-btn-primary text-xs py-3.5 px-8 mt-2"
          >
            SHOP THE DROP
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Cart Items Table (8 cols) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Free Shipping Progress Alert */}
            <div className="bg-reckless-card border border-white/10 p-4 space-y-2 font-mono text-xs">
              <div className="flex justify-between items-center">
                {amountForFreeShipping > 0 ? (
                  <span className="text-reckless-offwhite">
                    Add <span className="text-reckless-acid font-bold">{amountForFreeShipping} EGP</span> more for <span className="text-white font-bold uppercase">FREE EXPRESS DELIVERY</span>
                  </span>
                ) : (
                  <span className="text-reckless-acid font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> UNLOCKED FREE NATIONWIDE EXPRESS DELIVERY
                  </span>
                )}
                <span className="text-reckless-muted">{freeShippingProgress}%</span>
              </div>
              <div className="w-full bg-black h-2 border border-white/10 overflow-hidden">
                <div
                  className="bg-reckless-acid h-full transition-all duration-500"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* List */}
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row gap-4 p-4 bg-reckless-card border border-white/10"
                >
                  {/* Thumbnail */}
                  <div className="w-24 h-32 bg-reckless-black border border-white/10 shrink-0 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <div>
                          <h3
                            onClick={() => onNavigate('product-detail', { slug: item.productSlug })}
                            className="font-display font-bold text-sm uppercase text-white hover:text-reckless-acid transition-colors cursor-pointer"
                          >
                            {item.productName}
                          </h3>
                          <span className="font-mono text-[11px] text-reckless-muted">SKU: {item.sku}</span>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-reckless-muted hover:text-reckless-red p-1 transition-colors"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 mt-2 font-mono text-xs">
                        <div className="flex items-center gap-1.5">
                          <span className="text-reckless-muted uppercase">COLOR:</span>
                          <span
                            className="w-3 h-3 rounded-full border border-white/30 inline-block"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          <span className="text-white font-bold">{item.color}</span>
                        </div>

                        <div>
                          <span className="text-reckless-muted uppercase">SIZE:</span>{' '}
                          <span className="text-white font-bold">{item.size}</span>
                        </div>
                      </div>
                    </div>

                    {/* Bottom controls */}
                    <div className="flex justify-between items-center pt-4 border-t border-white/5 mt-3">
                      {/* Quantity */}
                      <div className="flex items-center border border-white/20 bg-reckless-black">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-2 text-reckless-muted hover:text-white transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-mono font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.maxStock}
                          className="p-2 text-reckless-muted hover:text-white transition-colors disabled:opacity-30"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Line Price */}
                      <div className="text-right font-mono">
                        <span className="text-base font-bold text-white">
                          {(item.salePrice || item.price) * item.quantity} EGP
                        </span>
                        {item.salePrice && item.salePrice < item.price && (
                          <div className="flex items-center justify-end gap-1.5 mt-0.5">
                            <span className="text-xs text-reckless-muted line-through">
                              {item.price * item.quantity} EGP
                            </span>
                            <span className="text-[10px] font-bold text-reckless-acid">
                              (-{Math.round(((item.price - item.salePrice) / item.price) * 100)}%)
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            {/* Promo Code Card */}
            <div className="bg-reckless-card border border-white/10 p-5 space-y-3 font-mono text-xs">
              <span className="text-reckless-muted uppercase font-bold block">PROMO / DISCOUNT CODE</span>
              {appliedCoupon ? (
                <div className="p-3 bg-reckless-dark border border-reckless-acid/40 flex items-center justify-between text-reckless-acid">
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4" />
                    <div>
                      <span className="font-bold">{appliedCoupon.code}</span>
                      <p className="text-[10px] text-reckless-muted">{appliedCoupon.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={removeCoupon}
                    className="text-[11px] underline text-reckless-muted hover:text-white ml-2"
                  >
                    REMOVE
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    placeholder="ENTER CODE (e.g. RECKLESS10)"
                    className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 text-xs font-mono uppercase text-white placeholder-white/30 focus:outline-none focus:border-white"
                  />
                  <button
                    type="submit"
                    disabled={applying || !couponCode.trim()}
                    className="streetwear-btn-outline py-2 px-4 text-xs font-bold shrink-0"
                  >
                    {applying ? '...' : 'APPLY'}
                  </button>
                </form>
              )}
            </div>

            {/* Price Summary Breakdown */}
            <div className="bg-reckless-card border border-white/10 p-6 space-y-4 font-mono text-xs">
              <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-3">
                ORDER SUMMARY
              </h3>

              <div className="space-y-2">
                <div className="flex justify-between text-reckless-muted">
                  <span>Bag Subtotal</span>
                  <span className="text-white">{subtotal} EGP</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-reckless-acid font-bold">
                    <span>Promo Discount</span>
                    <span>-{discountAmount} EGP</span>
                  </div>
                )}

                <div className="flex justify-between text-reckless-muted">
                  <span>Estimated Shipping (COD)</span>
                  <span className="text-white">
                    {shippingFee === 0 ? <span className="text-reckless-acid font-bold uppercase">FREE</span> : `${shippingFee} EGP`}
                  </span>
                </div>

                <div className="border-t border-white/10 pt-3 flex justify-between text-base font-bold font-display text-white">
                  <span>TOTAL DUE ON DELIVERY</span>
                  <span className="text-xl text-reckless-offwhite">{grandTotal} EGP</span>
                </div>
              </div>

              {/* Notice if customer has previous failed/cancelled order */}
              {hasFailedOrder && lastFailedOrder && (
                <div className="p-3 bg-red-950/40 border border-red-500/60 rounded text-[11px] text-red-200 flex items-start gap-2.5 font-mono">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-bold text-red-400 uppercase block">CONTACT VERIFICATION REQUIRED</span>
                    <p className="leading-snug text-gray-300">
                      Your previous order #{lastFailedOrder.id} was {lastFailedOrder.orderStatus.toLowerCase()}. You will need to verify your active phone & address at checkout to complete this order.
                    </p>
                  </div>
                </div>
              )}

              {/* Checkout Button */}
              <button
                onClick={() => onNavigate('checkout')}
                className="w-full streetwear-btn-primary py-4 text-sm flex items-center justify-center gap-2 group mt-4"
              >
                <span>PROCEED TO CHECKOUT</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="p-3 bg-black/60 border border-white/10 text-[11px] text-reckless-muted space-y-1">
                <div className="flex items-center gap-2 text-reckless-acid font-bold uppercase">
                  <ShieldCheck className="w-4 h-4" /> 100% CASH ON DELIVERY ONLY (V1)
                </div>
                <p className="leading-snug">
                  No online card needed. Our courier will contact you by phone to confirm delivery time.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
