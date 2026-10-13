import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Phone, MapPin, User, Mail, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { adminService } from '../../services/adminService';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { ALL_GOVERNORATE_NAMES, getDistrictsForGovernorate } from '../../data/egyptLocations';

interface AdminVerifyCustomerModalProps {
  customer: {
    name: string;
    phone: string;
    secondaryPhone?: string;
    email?: string;
    governorate: string;
    city: string;
    fullAddress: string;
    apartmentFloor?: string;
    hasFailedDelivery?: boolean;
    totalOrders?: number;
  } | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const AdminVerifyCustomerModal: React.FC<AdminVerifyCustomerModalProps> = ({
  customer,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { refreshOrders } = useOrders();
  const { user } = useAuth();
  const { showToast } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [secondaryPhone, setSecondaryPhone] = useState('');
  const [email, setEmail] = useState('');
  const [governorate, setGovernorate] = useState('Cairo');
  const [city, setCity] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [apartmentFloor, setApartmentFloor] = useState('');
  const [adminNotes, setAdminNotes] = useState('Contact details verified via phone/WhatsApp call. Checkout unblocked.');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (customer) {
      setCustomerName(customer.name || '');
      setPhone(customer.phone || '');
      setSecondaryPhone(customer.secondaryPhone || '');
      setEmail(customer.email && customer.email !== 'N/A' ? customer.email : '');
      const gov = customer.governorate || 'Cairo';
      setGovernorate(gov);
      const districts = getDistrictsForGovernorate(gov);
      setCity(customer.city || districts[0] || '');
      setFullAddress(customer.fullAddress || '');
      setApartmentFloor(customer.apartmentFloor || '');
      setAdminNotes(
        customer.hasFailedDelivery
          ? 'Customer verified active mobile number & delivery address via support call. Delivery lock cleared.'
          : 'Contact data verified and updated in CRM.'
      );
    }
  }, [customer]);

  if (!isOpen || !customer) return null;

  const handleGovernorateChange = (newGov: string) => {
    setGovernorate(newGov);
    const districts = getDistrictsForGovernorate(newGov);
    if (districts.length > 0) {
      setCity(districts[0]);
    }
  };

  const handleApplyPreset = (text: string) => {
    setAdminNotes(text);
  };

  const cleanPhone = customer.phone.replace(/[^0-9]/g, '');
  const waMsg = `Hello ${customer.name}, this is RECKLESS Streetwear Customer Service. We are verifying your delivery address (${governorate} - ${city}) and mobile phone to ensure fast courier dispatch.`;
  const waUrl = `https://wa.me/20${cleanPhone.startsWith('0') ? cleanPhone.slice(1) : cleanPhone}?text=${encodeURIComponent(waMsg)}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim() || !phone.trim() || !fullAddress.trim()) {
      showToast('Missing Fields', 'Customer Name, Active Phone, and Street Address are required.', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      const adminName = user?.name ? `${user.name} (${user.role})` : 'Store Admin';

      const res = await adminService.updateCustomerContact({
        customerName: customerName.trim(),
        originalPhone: customer.phone.trim(),
        newPhone: phone.trim(),
        secondaryPhone: secondaryPhone.trim() || undefined,
        email: email.trim() || undefined,
        governorate: governorate.trim(),
        city: city.trim(),
        fullAddress: fullAddress.trim(),
        apartmentFloor: apartmentFloor.trim() || undefined,
        adminNotes: adminNotes.trim() || undefined,
        adminName,
      });

      await refreshOrders();

      showToast(
        'Customer Unblocked & Updated',
        `Contact information verified for ${customerName}. All checkout blocks lifted across ${res.ordersUpdated} associated orders.`,
        'success'
      );

      if (onSuccess) onSuccess();
      onClose();
    } catch (err: any) {
      showToast('Update Failed', err.message || 'Could not verify customer information.', 'error');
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
            <div className="w-10 h-10 bg-reckless-acid text-black flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-reckless-acid font-bold uppercase tracking-wider block text-[11px]">
                ADMIN CRM /// CUSTOMER VERIFICATION & UNBLOCK
              </span>
              <h3 className="font-display font-bold text-lg uppercase text-white">
                VERIFY & UPDATE: {customer.name}
              </h3>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 text-reckless-muted hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Failed Delivery Notice if applicable */}
        {customer.hasFailedDelivery && (
          <div className="bg-red-950/40 border border-red-500/50 p-4 rounded space-y-2">
            <div className="flex items-center gap-2 text-red-400 font-bold uppercase text-xs">
              <AlertTriangle className="w-4 h-4" />
              <span>PREVIOUS DELIVERY FAILURE / CANCELLATION DETECTED</span>
            </div>
            <p className="text-gray-200 text-[11px] leading-relaxed">
              This customer had an order cancelled or failed during delivery. Updating and verifying their contact info here will <strong>immediately unblock their account</strong> and allow 1-click checkout without manual confirmation.
            </p>
          </div>
        )}

        {/* Quick Contact & WhatsApp Bar */}
        <div className="bg-white/5 border border-white/10 p-3.5 flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-reckless-acid" />
            <span className="text-white font-bold">CURRENT NUMBER:</span>
            <span className="text-reckless-acid font-mono">{customer.phone}</span>
          </div>

          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold px-3 py-1.5 rounded text-[11px] inline-flex items-center gap-1.5 uppercase transition-colors"
          >
            <WhatsAppIcon variant="monochrome" className="w-3.5 h-3.5 fill-black" />
            <span>CHAT ON WHATSAPP</span>
          </a>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Customer Personal Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px]">CUSTOMER FULL NAME *</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Full Name"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-reckless-acid uppercase"
                />
                <User className="w-4 h-4 text-reckless-muted absolute right-3 top-2.5 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px]">CUSTOMER EMAIL</label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="customer@domain.com"
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-reckless-acid"
                />
                <Mail className="w-4 h-4 text-reckless-muted absolute right-3 top-2.5 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Phones */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px] flex justify-between">
                <span>VERIFIED ACTIVE PHONE *</span>
                <span className="text-reckless-acid font-bold">PRIMARY</span>
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="010XXXXXXXX"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-reckless-acid"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px]">SECONDARY / BACKUP PHONE</label>
              <input
                type="tel"
                value={secondaryPhone}
                onChange={(e) => setSecondaryPhone(e.target.value)}
                placeholder="011XXXXXXXX (Optional)"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-reckless-acid"
              />
            </div>
          </div>

          {/* Delivery Location */}
          <div className="border-t border-white/10 pt-4 space-y-4">
            <span className="text-white font-bold uppercase block text-xs flex items-center gap-2">
              <MapPin className="w-4 h-4 text-reckless-acid" />
              <span>VERIFIED SHIPPING DESTINATION</span>
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px]">GOVERNORATE *</label>
                <select
                  value={governorate}
                  onChange={(e) => handleGovernorateChange(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 uppercase text-white focus:outline-none cursor-pointer"
                >
                  {ALL_GOVERNORATE_NAMES.map((g) => (
                    <option key={g} value={g} className="bg-black text-white">{g}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-reckless-muted uppercase text-[11px]">CITY / DISTRICT *</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none cursor-pointer truncate"
                >
                  {getDistrictsForGovernorate(governorate).map((d) => (
                    <option key={d} value={d} className="bg-black text-white">{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px]">DETAILED STREET ADDRESS *</label>
              <input
                type="text"
                required
                value={fullAddress}
                onChange={(e) => setFullAddress(e.target.value)}
                placeholder="Building number, street name, square or landmark"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none focus:border-reckless-acid"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase text-[11px]">APARTMENT / FLOOR / VILLA DETAILS</label>
              <input
                type="text"
                value={apartmentFloor}
                onChange={(e) => setApartmentFloor(e.target.value)}
                placeholder="e.g. Apt 402, 4th Floor"
                className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white focus:outline-none"
              />
            </div>
          </div>

          {/* Admin Verification Notes */}
          <div className="border-t border-white/10 pt-4 space-y-2">
            <label className="text-reckless-muted uppercase text-[11px] font-bold text-white flex items-center justify-between">
              <span>ADMIN AUDIT & VERIFICATION NOTE</span>
              <span className="text-reckless-acid text-[10px]">SAVED TO INTERNAL AUDIT LOG</span>
            </label>

            <div className="flex flex-wrap gap-1.5 mb-1.5">
              <button
                type="button"
                onClick={() => handleApplyPreset('Phone verified via WhatsApp call. Customer confirmed active for delivery.')}
                className="px-2 py-1 bg-white/5 border border-white/10 hover:border-reckless-acid text-[10px] text-reckless-muted hover:text-white"
              >
                + WhatsApp Verified
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('Customer called support line and provided new secondary mobile number.')}
                className="px-2 py-1 bg-white/5 border border-white/10 hover:border-reckless-acid text-[10px] text-reckless-muted hover:text-white"
              >
                + Phone Call Update
              </button>
              <button
                type="button"
                onClick={() => handleApplyPreset('Address corrected and verified for courier dispatch. Checkout lock cleared.')}
                className="px-2 py-1 bg-white/5 border border-white/10 hover:border-reckless-acid text-[10px] text-reckless-muted hover:text-white"
              >
                + Address Verified
              </button>
            </div>

            <textarea
              rows={2}
              required
              value={adminNotes}
              onChange={(e) => setAdminNotes(e.target.value)}
              placeholder="Enter explanation of verification..."
              className="w-full bg-reckless-black border border-white/20 p-3 text-white text-xs focus:outline-none focus:border-reckless-acid"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex gap-3 border-t border-white/10">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 streetwear-btn-primary py-3.5 text-xs flex items-center justify-center gap-2 bg-reckless-acid text-black font-extrabold tracking-wider"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>UPDATING & UNBLOCKING...</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>SAVE VERIFIED DATA & UNBLOCK CUSTOMER</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="streetwear-btn-outline py-3.5 px-6 text-xs"
            >
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
