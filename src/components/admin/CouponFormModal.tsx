import React, { useState } from 'react';
import { X, Tag, Check } from 'lucide-react';
import { Coupon, DiscountType, CouponScope } from '../../types/coupon';
import { adminService } from '../../services/adminService';
import { useStore } from '../../context/StoreContext';

interface CouponFormModalProps {
  coupon?: Coupon | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export const CouponFormModal: React.FC<CouponFormModalProps> = ({
  coupon,
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { showToast } = useStore();
  const isEditing = !!coupon;

  const [code, setCode] = useState(coupon?.code || '');
  const [description, setDescription] = useState(coupon?.description || '');
  const [discountType, setDiscountType] = useState<DiscountType>(coupon?.discountType || 'percentage');
  const [discountValue, setDiscountValue] = useState(coupon?.discountValue || 10);
  const [minOrderAmount, setMinOrderAmount] = useState(coupon?.minOrderAmount || 500);
  const [maxUsageLimit, setMaxUsageLimit] = useState(coupon?.maxUsageLimit || 100);
  const [expirationDate, setExpirationDate] = useState(coupon?.expirationDate || '2026-12-31');
  const [scope, setScope] = useState<CouponScope>(coupon?.scope || 'all');
  const [isActive, setIsActive] = useState(coupon?.isActive ?? true);
  const [firstOrderOnly, setFirstOrderOnly] = useState(coupon?.firstOrderOnly ?? false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) {
      showToast('Validation Error', 'Promo code is required', 'warning');
      return;
    }

    const payload: Coupon = {
      id: coupon?.id || `coup-${Date.now()}`,
      code: code.trim().toUpperCase(),
      description: description.trim(),
      discountType,
      discountValue: Number(discountValue),
      minOrderAmount: Number(minOrderAmount),
      maxUsageLimit: Number(maxUsageLimit),
      currentUsageCount: coupon?.currentUsageCount || 0,
      expirationDate,
      scope,
      isActive,
      firstOrderOnly,
    };

    await adminService.saveCoupon(payload);
    showToast('Coupon Saved', `Promo code ${payload.code} is now active!`, 'success');
    if (onSuccess) onSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

      <div className="relative bg-reckless-dark border border-white/20 text-reckless-offwhite max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-fade-in z-10 max-h-[90vh] overflow-y-auto space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <Tag className="w-5 h-5 text-reckless-acid" />
            <h3 className="font-display font-bold text-lg uppercase text-white">
              {isEditing ? 'EDIT PROMO CODE' : 'CREATE PROMO CODE'}
            </h3>
          </div>
          <button onClick={onClose} className="p-1.5 text-reckless-muted hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
          <div className="space-y-1.5">
            <label className="text-reckless-muted uppercase">PROMO CODE</label>
            <input
              type="text"
              required
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="e.g. DROP01, VIP20, FREESHIP"
              className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-sm uppercase font-bold text-white placeholder-white/30 focus:outline-none focus:border-white"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-reckless-muted uppercase">DESCRIPTION</label>
            <input
              type="text"
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. 15% off on debut DROP 01 collection"
              className="w-full bg-reckless-black border border-white/20 px-3.5 py-2.5 text-white placeholder-white/30 focus:outline-none focus:border-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">DISCOUNT TYPE</label>
              <select
                value={discountType}
                onChange={(e) => setDiscountType(e.target.value as DiscountType)}
                className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 uppercase text-white focus:outline-none"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Amount (EGP)</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">
                VALUE ({discountType === 'percentage' ? '%' : 'EGP'})
              </label>
              <input
                type="number"
                required
                min="1"
                value={discountValue}
                onChange={(e) => setDiscountValue(Number(e.target.value))}
                className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">MIN ORDER (EGP)</label>
              <input
                type="number"
                min="0"
                value={minOrderAmount}
                onChange={(e) => setMinOrderAmount(Number(e.target.value))}
                className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-reckless-muted uppercase">USAGE LIMIT</label>
              <input
                type="number"
                min="1"
                value={maxUsageLimit}
                onChange={(e) => setMaxUsageLimit(Number(e.target.value))}
                className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 text-white focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-reckless-muted uppercase">EXPIRATION DATE</label>
            <input
              type="date"
              value={expirationDate}
              onChange={(e) => setExpirationDate(e.target.value)}
              className="w-full bg-reckless-black border border-white/20 px-3 py-2.5 text-white focus:outline-none"
            />
          </div>

          <div className="space-y-2 p-3 bg-black/40 border border-white/10">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={firstOrderOnly}
                onChange={(e) => setFirstOrderOnly(e.target.checked)}
                className="w-4 h-4 bg-black text-white rounded-none"
              />
              <span>APPLY ONLY TO CUSTOMER'S FIRST ORDER</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="w-4 h-4 bg-black text-reckless-acid rounded-none"
              />
              <span>COUPON IS ACTIVE</span>
            </label>
          </div>

          <div className="pt-2 flex gap-3">
            <button type="submit" className="flex-1 streetwear-btn-primary py-3">
              SAVE PROMO CODE
            </button>
            <button type="button" onClick={onClose} className="streetwear-btn-outline py-3 px-6">
              CANCEL
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
