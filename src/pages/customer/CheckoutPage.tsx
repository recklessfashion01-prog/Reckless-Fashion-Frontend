import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck, Truck, ArrowRight, Lock, CheckCircle2, AlertCircle } from 'lucide-react';
import { WhatsAppIcon } from '../../components/common/WhatsAppIcon';
import { useStore } from '../../context/StoreContext';
import { useOrders } from '../../context/OrderContext';
import { useInventory } from '../../context/InventoryContext';
import { useAuth } from '../../context/AuthContext';
import { ShippingAddress, OrderItem } from '../../types/order';
import { ALL_GOVERNORATE_NAMES, getDistrictsForGovernorate } from '../../data/egyptLocations';
import { trackInitiateCheckout, trackPurchase } from '../../utils/metaPixel';

interface CheckoutPageProps {
  onNavigate: (page: string, params?: any) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { cart, subtotal, shippingFee, grandTotal, appliedCoupon, discountAmount, clearCart, showToast, addNotification } = useStore();
  const { createOrder, orders } = useOrders();
  const { decrementStockForOrder } = useInventory();
  const { user } = useAuth();

  const [fullName, setFullName] = useState(user?.name || 'Karim Mostafa');
  const [email, setEmail] = useState(user?.email || 'karim.street@reckless.eg');
  const [phoneNumber, setPhoneNumber] = useState(user?.phone || '01012345678');
  const [secondaryPhone, setSecondaryPhone] = useState('');
  const [governorate, setGovernorate] = useState('Cairo');
  const [city, setCity] = useState(getDistrictsForGovernorate('Cairo')[0] || 'New Cairo / Tagamoa (1st, 3rd, 5th Settlement, Beit El Watan)');
  const [fullAddress, setFullAddress] = useState('Building 14, Street 90 South, District 3');
  const [apartmentFloor, setApartmentFloor] = useState('Apt 402, 4th Floor');
  const [notes, setNotes] = useState('Please call 15 minutes prior to delivery.');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasTrackedCheckoutRef = useRef(false);

  // Track Meta Pixel InitiateCheckout once per checkout session
  useEffect(() => {
    if (!hasTrackedCheckoutRef.current && cart.length > 0) {
      hasTrackedCheckoutRef.current = true;
      trackInitiateCheckout(cart, grandTotal);
    }
  }, [cart, grandTotal]);

  // Check for previous cancelled or failed delivery orders
  const previousFailedOrders = orders.filter(
    (o) =>
      (o.userId === user?.id || (user?.phone && (o.customerPhone === user.phone || o.shippingAddress.phoneNumber === user.phone)) || (user?.email && o.customerEmail === user.email)) &&
      (o.orderStatus === 'Cancelled' || o.orderStatus === 'Failed Delivery')
  );
  const lastFailedOrder = previousFailedOrders[0];

  // Has the contact data been updated/verified (either by admin in CRM/notes, or customer modified phone/address)?
  const isVerifiedByAdmin = lastFailedOrder?.internalNotes?.some(
    (n) => n.includes('verified & updated by Admin') || n.includes('Contact information updated')
  );

  const cleanCurrentPhone = phoneNumber.replace(/[^0-9]/g, '');
  const cleanFailedPhone = lastFailedOrder ? (lastFailedOrder.customerPhone || lastFailedOrder.shippingAddress.phoneNumber).replace(/[^0-9]/g, '') : '';
  const isSamePhone = cleanCurrentPhone.length > 0 && cleanCurrentPhone === cleanFailedPhone;
  const isSameAddress = lastFailedOrder && fullAddress.trim().toLowerCase() === lastFailedOrder.shippingAddress.fullAddress.trim().toLowerCase();

  // Block ONLY if the customer is still using the exact same unverified phone and address AND not yet verified by Admin!
  const isBlocked = !!lastFailedOrder && !isVerifiedByAdmin && isSamePhone && isSameAddress;
  const isUpdatedOrVerified = !!lastFailedOrder && (isVerifiedByAdmin || !isSamePhone || !isSameAddress);

  const governorates = ALL_GOVERNORATE_NAMES;
  const availableDistricts = getDistrictsForGovernorate(governorate);

  const handleGovernorateChange = (newGov: string) => {
    setGovernorate(newGov);
    const districts = getDistrictsForGovernorate(newGov);
    if (districts.length > 0) {
      setCity(districts[0]);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="font-display font-bold text-2xl uppercase text-white">NO ITEMS IN BAG TO CHECKOUT</h2>
        <p className="font-mono text-xs text-reckless-muted">Your shopping bag is empty.</p>
        <button onClick={() => onNavigate('shop')} className="streetwear-btn-primary py-3 px-8 text-xs mt-2">
          EXPLORE NEW DROP
        </button>
      </div>
    );
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phoneNumber.trim() || !city.trim() || !fullAddress.trim()) {
      showToast('Missing Fields', 'Please complete all required shipping fields.', 'warning');
      return;
    }

    // Phone validation
    const cleanPhone = phoneNumber.replace(/[^0-9+]/g, '');
    if (cleanPhone.length < 9) {
      showToast('Invalid Phone', 'Please provide a valid active mobile phone number for confirmation.', 'warning');
      return;
    }

    if (isBlocked) {
      showToast(
        'Admin Verification Required',
        `Your previous order (#${lastFailedOrder.id}) was ${lastFailedOrder.orderStatus.toLowerCase()}. Please contact our support on WhatsApp (+20 104 128 4366) so an admin can verify your delivery data, or enter your new active contact details.`,
        'error'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const shippingAddress: ShippingAddress = {
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        secondaryPhone: secondaryPhone.trim() || undefined,
        governorate,
        city: city.trim(),
        fullAddress: fullAddress.trim(),
        apartmentFloor: apartmentFloor.trim(),
        notes: notes.trim() || undefined,
      };

      const orderItems: OrderItem[] = cart.map((item, idx) => ({
        id: `oi-${Date.now()}-${idx}`,
        productId: item.productId,
        productName: item.productName,
        productSlug: item.productSlug,
        image: item.image,
        color: item.color,
        colorHex: item.colorHex,
        size: item.size,
        sku: item.sku,
        unitPrice: item.salePrice || item.price,
        quantity: item.quantity,
        totalPrice: (item.salePrice || item.price) * item.quantity,
      }));

      const newOrder = await createOrder({
        userId: user?.id,
        customerName: fullName.trim(),
        customerPhone: phoneNumber.trim(),
        customerEmail: email.trim() || user?.email || 'customer@reckless.eg',
        shippingAddress,
        items: orderItems,
        subtotal,
        shippingFee,
        discountAmount,
        couponCode: appliedCoupon?.code,
        total: grandTotal,
        paymentMethod: 'Cash on Delivery',
        orderStatus: 'Pending Confirmation',
        estimatedDelivery: '2-4 Business Days',
        customerNotes: notes.trim() || undefined,
        confirmedUpdatedInfo: isUpdatedOrVerified,
      });

      // Automatically decrement stock
      await decrementStockForOrder(orderItems);

      // Track Meta Pixel Purchase conversion
      trackPurchase({
        orderId: newOrder.id,
        items: orderItems,
        total: grandTotal,
      });

      // Customer notification
      addNotification({
        title: 'Order Placed Successfully',
        message: `Order #${newOrder.id} has been received. Official confirmation sent from reckless.fashion01@gmail.com to ${email.trim()}.`,
        type: 'Order Confirmation',
        targetRole: 'customer',
        userId: user?.id,
        link: 'order-tracking',
      });

      // Clear the cart
      clearCart();

      // Navigate to order confirmation
      onNavigate('order-confirmation', { orderId: newOrder.id, order: newOrder });
    } catch (err: any) {
      showToast('Order Blocked', err.message || 'Failed to place order. Please verify your contact information.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const rawWaMsg = lastFailedOrder
    ? `Hello RECKLESS Support, I am on the checkout page. My previous order #${lastFailedOrder.id} was ${lastFailedOrder.orderStatus.toLowerCase()} and I would like assistance with my delivery information.`
    : 'Hello RECKLESS Support, I would like assistance with my order checkout.';
  const waUrl = `https://wa.me/201041284366?text=${encodeURIComponent(rawWaMsg)}`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 text-xs font-mono text-reckless-muted uppercase mb-1">
          <button onClick={() => onNavigate('cart')} className="hover:text-white">SHOPPING BAG</button>
          <span>/</span>
          <span className="text-white">CASH ON DELIVERY CHECKOUT</span>
        </div>
        <h1 className="font-bebas text-4xl sm:text-5xl uppercase text-white font-extrabold tracking-wider leading-none">
          CHECKOUT & DELIVERY DETAILS
        </h1>
      </div>

      {/* Contact Verification Notice: Blocked vs Updated / Admin-Verified */}
      {isBlocked && (
        <div className="p-5 bg-red-950/40 border-2 border-red-500 rounded text-white font-mono text-xs space-y-3.5 shadow-2xl animate-fade-in">
          <div className="flex items-start justify-between gap-4 flex-col sm:flex-row">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-red-600 rounded shrink-0 mt-0.5">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-red-400 uppercase text-sm">
                    ⚠️ CONTACT VERIFICATION REQUIRED (PREVIOUS ORDER #{lastFailedOrder?.id} WAS {lastFailedOrder?.orderStatus.toUpperCase()})
                  </span>
                </div>
                <p className="text-gray-200 text-xs leading-relaxed">
                  Our courier records show that your previous order <strong>#{lastFailedOrder?.id}</strong> could not be delivered due to phone/address reachability issues.
                </p>
                <p className="text-gray-300 text-[11px]">
                  To unblock checkout, please message our support team on WhatsApp so an administrator can verify and update your information with you, or enter your new active contact details below.
                </p>
              </div>
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold px-4 py-2.5 rounded text-xs inline-flex items-center gap-2 uppercase tracking-wider transition-colors shadow"
            >
              <WhatsAppIcon variant="monochrome" className="w-4 h-4 fill-black" />
              <span>CHAT ON WHATSAPP (+20 104 128 4366)</span>
            </a>
          </div>
        </div>
      )}

      {isUpdatedOrVerified && (
        <div className="p-4 bg-emerald-950/40 border-2 border-emerald-500/60 rounded text-white font-mono text-xs space-y-1.5 shadow-xl animate-fade-in flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-600 text-black rounded shrink-0">
              <CheckCircle2 className="w-5 h-5 text-black" />
            </div>
            <div>
              <span className="font-bold text-emerald-400 uppercase text-xs block">
                {isVerifiedByAdmin
                  ? '✓ CONTACT DETAILS VERIFIED BY SUPPORT / ADMIN — READY FOR CHECKOUT'
                  : '✓ UPDATED CONTACT DETAILS ENTERED — CHECKOUT UNBLOCKED'}
              </span>
              <p className="text-emerald-100/90 text-[11px]">
                {isVerifiedByAdmin
                  ? 'Your contact and delivery information has been verified and updated by our support team. No further confirmation required.'
                  : 'You have entered new contact details different from previous failed deliveries. Proceed directly to checkout.'}
              </p>
            </div>
          </div>
          <span className="stamp-badge border-emerald-400/50 text-emerald-400 bg-black text-[10px]">
            READY TO DISPATCH
          </span>
        </div>
      )}

      <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Form: Delivery Address (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-reckless-card border border-white/10 p-6 space-y-6 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-display font-bold text-sm uppercase text-white tracking-wider">
                1. RECIPIENT & CONTACT INFORMATION
              </span>
              <span className="text-reckless-acid font-bold text-[10px]">REQUIRED FOR COURIER</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-reckless-muted uppercase">FULL NAME *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Karim Mostafa"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white uppercase"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-reckless-muted uppercase">EMAIL FOR CONFIRMATION RECEIPT *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@reckless.eg"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
                />
                <span className="text-[10px] text-reckless-muted block">
                  Confirmation receipt will be dispatched from <strong className="text-white">reckless.fashion01@gmail.com</strong>
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">PRIMARY MOBILE PHONE *</label>
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="010XXXXXXXX or 011XXXXXXXX"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
                />
                <span className="text-[10px] text-reckless-muted block">
                  Our dispatch officer will call this number to verify your order.
                </span>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">SECONDARY PHONE (OPTIONAL)</label>
                <input
                  type="tel"
                  value={secondaryPhone}
                  onChange={(e) => setSecondaryPhone(e.target.value)}
                  placeholder="Backup contact number"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
                />
              </div>
            </div>
          </div>

          <div className="bg-reckless-card border border-white/10 p-6 space-y-6 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="font-display font-bold text-sm uppercase text-white tracking-wider">
                2. SHIPPING DESTINATION
              </span>
              <span className="text-reckless-muted text-[10px]">ALL GOVERNORATES</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">GOVERNORATE *</label>
                <select
                  value={governorate}
                  onChange={(e) => handleGovernorateChange(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono uppercase text-white focus:outline-none focus:border-white cursor-pointer"
                >
                  {governorates.map((g) => (
                    <option key={g} value={g} className="bg-reckless-dark text-white">{g}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase">CITY / DISTRICT / AREA *</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white focus:outline-none focus:border-white cursor-pointer truncate"
                >
                  {availableDistricts.map((d) => (
                    <option key={d} value={d} className="bg-reckless-dark text-white">{d}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-reckless-muted uppercase">FULL STREET ADDRESS *</label>
                <input
                  type="text"
                  required
                  value={fullAddress}
                  onChange={(e) => setFullAddress(e.target.value)}
                  placeholder="Building number, Street name, landmark or square"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-reckless-muted uppercase">APARTMENT / FLOOR / VILLA DETAILS</label>
                <input
                  type="text"
                  value={apartmentFloor}
                  onChange={(e) => setApartmentFloor(e.target.value)}
                  placeholder="Floor number, Apartment number, or Gate entrance instructions"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
                />
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <label className="text-reckless-muted uppercase">DELIVERY NOTES / SPECIAL INSTRUCTIONS</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Call before arrival, leave with security at gate, prefer delivery after 3 PM"
                  className="w-full bg-reckless-black border border-white/20 p-3 text-xs font-mono text-white placeholder-white/30 focus:outline-none focus:border-white"
                />
              </div>
            </div>
          </div>

          {/* Payment Method Notice */}
          <div className="bg-reckless-card border border-reckless-acid/40 p-6 space-y-3 font-mono text-xs">
            <div className="flex items-center gap-2 text-reckless-acid font-bold uppercase text-sm">
              <ShieldCheck className="w-5 h-5" /> PAYMENT METHOD: 100% CASH ON DELIVERY (COD)
            </div>
            <p className="text-reckless-offwhite leading-relaxed">
              In accordance with V1 store policy, no upfront online card payments are accepted. You will pay the courier in cash upon receiving and inspecting your package.
            </p>
          </div>
        </div>

        {/* Right Summary Column (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-reckless-card border border-white/10 p-6 space-y-6 font-mono text-xs">
            <h3 className="font-display font-bold text-sm uppercase text-white tracking-wider border-b border-white/10 pb-3">
              YOUR ORDER RECAP ({cart.reduce((s, i) => s + i.quantity, 0)})
            </h3>

            {/* Item Mini List */}
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1 divide-y divide-white/5">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-3 pt-3 first:pt-0">
                  <div className="w-14 h-16 bg-black border border-white/10 shrink-0 overflow-hidden">
                    <img src={item.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-bold text-xs uppercase text-white truncate">
                      {item.productName}
                    </h4>
                    <div className="text-[11px] text-reckless-muted">
                      {item.color} / SIZE {item.size} • QTY: {item.quantity}
                    </div>
                    <div className="font-bold text-white mt-1">
                      {(item.salePrice || item.price) * item.quantity} EGP
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Price Calculations */}
            <div className="border-t border-white/10 pt-4 space-y-2">
              <div className="flex justify-between text-reckless-muted">
                <span>Subtotal</span>
                <span className="text-white">{subtotal} EGP</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-reckless-acid font-bold">
                  <span>Promo Discount ({appliedCoupon?.code})</span>
                  <span>-{discountAmount} EGP</span>
                </div>
              )}

              <div className="flex justify-between text-reckless-muted">
                <span>Shipping Fee (COD)</span>
                <span className="text-white">
                  {shippingFee === 0 ? <span className="text-reckless-acid font-bold uppercase">FREE</span> : `${shippingFee} EGP`}
                </span>
              </div>

              <div className="border-t border-white/10 pt-3 flex justify-between text-base font-bold font-display text-white">
                <span>TOTAL PAYABLE ON DELIVERY</span>
                <span className="text-2xl text-reckless-acid">{grandTotal} EGP</span>
              </div>
            </div>

            {/* Primary Order Placement Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 text-sm flex items-center justify-center gap-2 group mt-4 font-black transition-all ${
                isBlocked
                  ? 'bg-red-700 hover:bg-red-600 text-white border border-red-400 cursor-not-allowed'
                  : 'streetwear-btn-primary'
              }`}
            >
              <span>
                {isBlocked
                  ? '⚠️ CONTACT WHATSAPP SUPPORT OR UPDATE DETAILS'
                  : isSubmitting
                  ? 'CONFIRMING ORDER...'
                  : 'PLACE ORDER (CASH ON DELIVERY)'}
              </span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-[11px] text-center text-reckless-muted">
              By clicking Place Order, you confirm that you will be reachable by phone to confirm order shipment.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
};
