export type AdminRole = 'Super Admin' | 'Store Manager' | 'Fulfillment Agent' | 'Support Specialist';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: AdminRole;
  avatar?: string;
  isActive: boolean;
  createdAt: string;
  lastLogin: string;
  permissions: string[];
}

export interface AuditLog {
  id: string;
  adminId: string;
  adminName: string;
  adminRole: string;
  action: string;
  targetEntity: string; // 'Order', 'Product', 'Variant', 'Coupon', 'User', 'Settings'
  targetId: string;
  details: string;
  timestamp: string;
  ipAddress: string;
}

export interface SystemSettings {
  storeName: string;
  tagline: string;
  supportPhone: string;
  supportEmail: string;
  currency: string;
  freeShippingThreshold: number; // e.g. 1500 EGP
  defaultShippingFee: number; // e.g. 60 EGP
  governorateShippingFees: { [key: string]: number };
  announcementText: string;
  announcementActive: boolean;
  orderPrefix: string; // e.g. 'RC-'
  allowGuestCheckout: boolean;
}

export interface SalesReportData {
  period: string;
  sales: number;
  orders: number;
  delivered: number;
  cancelled: number;
  failed: number;
}
