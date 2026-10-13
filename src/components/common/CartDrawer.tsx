import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, ShieldCheck, Check } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

interface CartDrawerProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({ onNavigate }) => {
  const {
    cart,
    isCartOpen,
    closeCart,
    updateCartQuantity,
    removeFromCart,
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

  const [couponCode, setCouponCode] = useState('');
  const [applying, setApplying] = useState(false);

  if (!isCartOpen) return null;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    setApplying(true);
    await applyCoupon(couponCode);
    setApplying(false);
  };

  const freeShippingProgress = Math.min(100, Math.round(((freeShippingThreshold - amountForFreeShipping) / freeShippingThreshold) * 100));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-reckless-dark border-l border-white/10 text-reckless-offwhite shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-reckless-black">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-reckless-acid" />
              <h2 className="font-display font-bold text-base tracking-widest text-white uppercase">
                YOUR SHOPPING BAG ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 text-reckless-muted hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close cart drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free Shipping Meter */}
          <div className="bg-reckless-charcoal/50 p-4 border-b border-white/10 text-xs font-mono">
            {amountForFreeShipping > 0 ? (
              <p className="text-reckless-offwhite mb-2">
                Add <span className="text-reckless-acid font-bold">{amountForFreeShipping} EGP</span> more to unlock <span className="text-white font-bold uppercase">FREE EXPRESS DELIVERY</span>
              </p>
            ) : (
              <p className="text-reckless-acid font-bold flex items-center gap-1.5 mb-2">
                <Check className="w-4 h-4" /> YOU UNLOCKED FREE EXPRESS DELIVERY!
              </p>
            )}
            <div className="w-full bg-black/60 h-2 overflow-hidden border border-white/10">
              <div
                className="bg-reckless-acid h-full transition-all duration-500"
                style={{ width: `${freeShippingProgress}%` }}
              />
            </div>
          </div>

          {/* Cart Item List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 border border-white/20 flex items-center justify-center text-reckless-muted">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">YOUR BAG IS EMPTY</h3>
                <p className="text-xs text-reckless-muted font-mono max-w-xs">
                  Don't sleep on the new drop. Limited stock available per size.
                </p>
                <button
                  onClick={() => {
                    closeCart();
                    onNavigate('shop');
                  }}
                  className="streetwear-btn-primary text-xs py-3 px-6 mt-4"
                >
                  EXPLORE NEW DROP
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 p-3.5 bg-reckless-card border border-white/10 relative group"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 bg-reckless-black shrink-0 overflow-hidden border border-white/10">
                    <img
                      src={item.image}
                      alt={item.productName}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4
                          onClick={() => {
                            closeCart();
                            onNavigate('product-detail', { slug: item.productSlug });
                          }}
                          className="font-display font-bold text-xs uppercase text-white hover:text-reckless-acid transition-colors cursor-pointer line-clamp-1"
                        >
                          {item.productName}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-reckless-muted hover:text-reckless-red transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2 mt-1 text-[11px] font-mono text-reckless-muted">
                        <span className="flex items-center gap-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-white/30 inline-block"
                            style={{ backgroundColor: item.colorHex }}
                          />
                          {item.color}
                        </span>
                        <span>•</span>
                        <span className="font-bold text-white uppercase">SIZE: {item.size}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-white/20 bg-reckless-black">
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                          className="p-1.5 text-reckless-muted hover:text-white transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono font-bold text-white">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                          disabled={item.quantity >= item.maxStock}
                          className="p-1.5 text-reckless-muted hover:text-white transition-colors disabled:opacity-30"
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Item Total Price */}
                      <div className="text-right">
                        <span className="font-mono text-xs font-bold text-white">
                          {(item.salePrice || item.price) * item.quantity} EGP
                        </span>
                        {item.salePrice && item.salePrice < item.price && (
                          <div className="flex items-center justify-end gap-1 font-mono">
                            <span className="text-[10px] text-reckless-muted line-through">
                              {item.price * item.quantity} EGP
                            </span>
                            <span className="text-[9px] font-bold text-reckless-acid">
                              (-{Math.round(((item.price - item.salePrice) / item.price) * 100)}%)
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer Summary */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-reckless-black space-y-4">
              {/* Coupon Code Input */}
              <div className="border border-white/10 p-3 bg-reckless-dark">
                {appliedCoupon ? (
                  <div className="flex items-center justify-between font-mono text-xs text-reckless-acid">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Tag className="w-3.5 h-3.5" /> CODE "{appliedCoupon.code}" APPLIED (-{discountAmount} EGP)
                    </span>
                    <button
                      onClick={removeCoupon}
                      className="text-reckless-muted hover:text-white text-[11px] underline"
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
                      placeholder="PROMO CODE (e.g. RECKLESS10)"
                      className="w-full bg-black border border-white/20 px-3 py-2 text-xs font-mono uppercase text-white placeholder-white/30 focus:outline-none focus:border-white"
                    />
                    <button
                      type="submit"
                      disabled={applying || !couponCode.trim()}
                      className="streetwear-btn-outline py-2 px-4 text-xs font-bold shrink-0"
                    >
                      {applying ? 'APPLYING...' : 'APPLY'}
                    </button>
                  </form>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between text-reckless-muted">
                  <span>Subtotal</span>
                  <span className="text-white">{subtotal} EGP</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-reckless-acid">
                    <span>Discount</span>
                    <span>-{discountAmount} EGP</span>
                  </div>
                )}
                <div className="flex justify-between text-reckless-muted">
                  <span>Estimated Shipping (COD)</span>
                  <span className="text-white">
                    {shippingFee === 0 ? <span className="text-reckless-acid font-bold uppercase">FREE</span> : `${shippingFee} EGP`}
                  </span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between text-sm font-bold font-display text-white">
                  <span>ESTIMATED TOTAL</span>
                  <span className="text-base text-reckless-offwhite">{grandTotal} EGP</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    closeCart();
                    onNavigate('checkout');
                  }}
                  className="w-full streetwear-btn-primary py-4 text-sm flex items-center justify-center gap-2 group"
                >
                  <span>CHECKOUT (CASH ON DELIVERY)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => {
                    closeCart();
                    onNavigate('cart');
                  }}
                  className="w-full streetwear-btn-outline py-2.5 text-xs text-center"
                >
                  VIEW FULL SHOPPING BAG
                </button>
              </div>

              <div className="flex items-center justify-center gap-2 text-[10px] text-reckless-muted font-mono text-center pt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-reckless-acid" />
                <span>Zero upfront payment. Pay cash upon delivery.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
