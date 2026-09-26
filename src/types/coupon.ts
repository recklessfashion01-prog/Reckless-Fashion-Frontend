export type DiscountType = 'percentage' | 'fixed';

export type CouponScope = 'all' | 'specific_products' | 'specific_collections' | 'first_order_only';

export interface Coupon {
  id: string;
  code: string; // e.g. 'RECKLESS10', 'DROP01'
  description: string;
  discountType: DiscountType;
  discountValue: number; // e.g. 10 (%) or 150 (EGP)
  minOrderAmount: number;
  maxUsageLimit: number;
  currentUsageCount: number;
  expirationDate: string;
  scope: CouponScope;
  applicableProductIds?: string[];
  applicableCollectionIds?: string[];
  isActive: boolean;
  firstOrderOnly?: boolean;
}
