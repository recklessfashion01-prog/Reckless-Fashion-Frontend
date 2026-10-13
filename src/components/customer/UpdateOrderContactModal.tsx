import React, { useState } from 'react';
import { X, MapPin, Phone, User, Mail, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { Order } from '../../types/order';
import { useOrders } from '../../context/OrderContext';
import { useStore } from '../../context/StoreContext';

interface UpdateOrderContactModalProps {
  order: Order;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const UpdateOrderContactModal: React.FC<UpdateOrderContactModalProps> = ({
  order,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { updateOrderContactInfo } = useOrders();
  const { showToast } = useStore();

  const [fullName, setFullName] = useState(order.shippingAddress.fullName || order.customerName || '');
  const [phoneNumber, setPhoneNumber] = useState(order.shippingAddress.phoneNumber || order.customerPhone || '');
  const [secondaryPhone, setSecondaryPhone] = useState(order.shippingAddress.secondaryPhone || '');
  const [email, setEmail] = useState(order.customerEmail || '');
  const [governorate, setGovernorate] = useState(order.shippingAddress.governorate || 'Cairo');
  const [city, setCity] = useState(order.shippingAddress.city || '');
  const [fullAddress, setFullAddress] = useState(order.shippingAddress.fullAddress || '');
  const [apartmentFloor, setApartmentFloor] = useState(order.shippingAddress.apartmentFloor || '');
  const [notes, setNotes] = useState(order.customerNotes || '');
  const [requestRedelivery, setRequestRedelivery] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const rawWaMsg = `Hello RECKLESS Support, I have an issue with my Order #${order.id}. My delivery attempt failed and I would like to update my contact info to: Phone: ${phoneNumber}, Address: ${governorate} - ${city}, ${fullAddress}. Please re-dispatch my order.`;
  const waUrl = `https://wa.me/201041284366?text=${encodeURIComponent(rawWaMsg)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim() || !fullAddress.trim()) {
      showToast('Missing Info', 'Please provide a valid phone number and delivery address.', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      await updateOrderContactInfo(order.id, {
        customerName: fullName.trim(),
        customerPhone: phoneNumber.trim(),
        customerEmail: email.trim() || undefined,
        shippingAddress: {
          fullName: fullName.trim(),
          phoneNumber: phoneNumber.trim(),
          secondaryPhone: secondaryPhone.trim() || undefined,
          governorate: governorate.trim(),
          city: city.trim(),
          fullAddress: fullAddress.trim(),
          apartmentFloor: apartmentFloor.trim() || undefined,
          notes: notes.trim() || undefined,
        },
        customerNotes: notes.trim() || undefined,
        requestRedelivery,
        updatedBy: 'Customer (Self-Service Update)',
      });

      showToast(
        'Information Updated',
        `Contact details saved for Order #${order.id}. Our courier team has been queued for re-dispatch!`,
        'success'
      );

      if (onSuccess) onSuccess();
      onClose();
    } catch (err: any) {
      showToast('Update Failed', err.message || 'Could not update order information.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-2xl w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[90vh] overflow-y-auto space-y-6 font-mono text-xs">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-red-600 text-white flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-reckless-red font-bold uppercase tracking-wider block text-[11px]">
                ACTION REQUIRED /// FAILED DELIVERY RESOLUTION
              </span>
              <h3 className="font-display font-bold text-lg uppercase text-white">
                UPDATE CONTACT & ADDRESS FOR #{order.id}
              </h3>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-reckless-muted hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* WhatsApp Quick Resolution Card */}
        <div className="bg-emerald-950/40 border border-emerald-500/40 p-4 rounded space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-emerald-400 font-bold uppercase flex items-center gap-1.5 text-[11px]">
              <WhatsAppIcon variant="branded" className="w-4 h-4" />
              <span>DIRECT WHATSAPP RESOLUTION (FASTEST)</span>
            </span>
            <span className="text-[10px] text-emerald-300 bg-emerald-900/50 px-2 py-0.5 rounded">INSTANT</span>
          </div>
          <p className="text-emerald-200/80 text-[11px] leading-relaxed">
            Need urgent help or prefer speaking to dispatch officers directly? Message our WhatsApp line with your Order #{order.id} pre-loaded:
          </p>
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold px-4 py-2.5 rounded text-xs transition-colors uppercase"
          >
            <WhatsAppIcon variant="monochrome" className="w-4 h-4 fill-black" />
            <span>OPEN WHATSAPP CHAT (+20 104 128 4366)</span>
          </a>
        </div>

        {/* Update Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="border-t border-white/10 pt-4">
            <span className="text-white font-bold uppercase block mb-3 text-xs flex items-center gap-2">
              <Phone className="w-4 h-4 text-reckless-acid" />
              <span>VERIFY MOBILE NUMBERS</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px]">PRIMARY MOBILE NUMBER *</label>
                <input
                  type="tel"
                  required
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="010XXXXXXXX"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-reckless-acid"
                />
                <span className="text-[10px] text-reckless-muted">Courier will call this number before arrival.</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px]">BACKUP / SECONDARY PHONE</label>
                <input
                  type="tel"
                  value={secondaryPhone}
                  onChange={(e) => setSecondaryPhone(e.target.value)}
                  placeholder="Optional second number"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-white"
                />
                <span className="text-[10px] text-reckless-muted">Used if primary number is unreachable.</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px]">RECIPIENT FULL NAME *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none uppercase"
                />
                <User className="w-4 h-4 text-reckless-muted absolute right-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px]">EMAIL ADDRESS</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
                <Mail className="w-4 h-4 text-reckless-muted absolute right-3 top-2.5 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-4">
            <span className="text-white font-bold uppercase block text-xs flex items-center gap-2">
              <MapPin className="w-4 h-4 text-reckless-acid" />
              <span>SHIPPING ADDRESS DETAILS</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px]">GOVERNORATE *</label>
                <input
                  type="text"
                  required
                  value={governorate}
                  onChange={(e) => setGovernorate(e.target.value)}
                  placeholder="e.g. Cairo / Giza / Alexandria"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px]">CITY / AREA *</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Nasr City / Maadi / Sheikh Zayed"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px]">DETAILED STREET ADDRESS *</label>
              <input
                type="text"
                required
                value={fullAddress}
                onChange={(e) => setFullAddress(e.target.value)}
                placeholder="Street name, landmark, building number"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px]">BUILDING & APARTMENT / FLOOR</label>
                <input
                  type="text"
                  value={apartmentFloor}
                  onChange={(e) => setApartmentFloor(e.target.value)}
                  placeholder="e.g. Apt 4B, 3rd Floor"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px]">DELIVERY INSTRUCTIONS / NOTES</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Call after 3 PM, gate passcode..."
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-white/5 p-3 border border-white/10">
            <input
              type="checkbox"
              id="redelivery"
              checked={requestRedelivery}
              onChange={(e) => setRequestRedelivery(e.target.checked)}
              className="w-4 h-4 bg-black text-reckless-acid rounded-none"
            />
            <label htmlFor="redelivery" className="text-white cursor-pointer uppercase text-[11px]">
              REQUEST IMMEDIATE RE-DISPATCH WITH UPDATED INFORMATION
            </label>
          </div>

          <div className="pt-3 flex gap-3 border-t border-white/10">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 streetwear-btn-primary py-3 text-xs flex items-center justify-center gap-2 bg-reckless-acid text-black font-bold"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>SAVING UPDATES...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>SAVE INFO & QUEUE FOR RE-DELIVERY</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="streetwear-btn-outline py-3 px-6 text-xs"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
