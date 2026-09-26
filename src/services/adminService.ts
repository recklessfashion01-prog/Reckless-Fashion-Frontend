import { Coupon } from '../types/coupon';
import { Category, Collection, Product } from '../types/product';
import { AdminUser, AuditLog, SystemSettings, SalesReportData } from '../types/admin';
import { mockCoupons } from '../data/mockCoupons';
import { mockCategories } from '../data/mockCategories';
import { mockCollections } from '../data/mockCollections';
import { mockAdminUsers, defaultSystemSettings } from '../data/mockUsers';
import { mockAuditLogs } from '../data/mockAuditLogs';
import { mockProducts } from '../data/mockProducts';
import { mockOrders } from '../data/mockOrders';
import { storage, STORAGE_KEYS, delay } from './api';

export const adminService = {
  // --- COUPONS ---
  getCoupons: async (): Promise<Coupon[]> => {
    await delay(100);
    return storage.get<Coupon[]>(STORAGE_KEYS.COUPONS, mockCoupons);
  },

  validateCoupon: async (code: string, subtotal: number, productIds: string[] = []): Promise<{ valid: boolean; coupon?: Coupon; error?: string; discountAmount: number }> => {
    await delay(200);
    const coupons = storage.get<Coupon[]>(STORAGE_KEYS.COUPONS, mockCoupons);
    const coupon = coupons.find((c) => c.code.toUpperCase() === code.trim().toUpperCase() && c.isActive);

    if (!coupon) {
      return { valid: false, error: 'Invalid or expired promo code', discountAmount: 0 };
    }

    if (subtotal < coupon.minOrderAmount) {
      return { valid: false, error: `Minimum order of ${coupon.minOrderAmount} EGP required for code ${coupon.code}`, discountAmount: 0 };
    }

    if (coupon.currentUsageCount >= coupon.maxUsageLimit) {
      return { valid: false, error: 'This promo code usage limit has been reached', discountAmount: 0 };
    }

    let discount = 0;
    if (coupon.discountType === 'percentage') {
      discount = Math.round((subtotal * coupon.discountValue) / 100);
    } else {
      discount = Math.min(coupon.discountValue, subtotal);
    }

    return { valid: true, coupon, discountAmount: discount };
  },

  saveCoupon: async (coupon: Coupon): Promise<Coupon> => {
    await delay(200);
    const coupons = storage.get<Coupon[]>(STORAGE_KEYS.COUPONS, mockCoupons);
    const index = coupons.findIndex((c) => c.id === coupon.id);

    if (index !== -1) {
      coupons[index] = coupon;
    } else {
      coupons.unshift(coupon);
    }

    storage.set(STORAGE_KEYS.COUPONS, coupons);
    return coupon;
  },

  deleteCoupon: async (id: string): Promise<void> => {
    await delay(200);
    let coupons = storage.get<Coupon[]>(STORAGE_KEYS.COUPONS, mockCoupons);
    coupons = coupons.filter((c) => c.id !== id);
    storage.set(STORAGE_KEYS.COUPONS, coupons);
  },

  // --- CATEGORIES & COLLECTIONS ---
  saveCategory: async (category: Category): Promise<Category> => {
    await delay(200);
    const categories = storage.get<Category[]>(STORAGE_KEYS.CATEGORIES, mockCategories);
    const index = categories.findIndex((c) => c.id === category.id);
    if (index !== -1) {
      categories[index] = category;
    } else {
      categories.push(category);
    }
    storage.set(STORAGE_KEYS.CATEGORIES, categories);
    return category;
  },

  deleteCategory: async (id: string): Promise<void> => {
    await delay(150);
    let categories = storage.get<Category[]>(STORAGE_KEYS.CATEGORIES, mockCategories);
    categories = categories.filter((c) => c.id !== id);
    storage.set(STORAGE_KEYS.CATEGORIES, categories);
  },

  saveCollection: async (collection: Collection): Promise<Collection> => {
    await delay(200);
    const collections = storage.get<Collection[]>(STORAGE_KEYS.COLLECTIONS, mockCollections);
    const index = collections.findIndex((c) => c.id === collection.id);
    if (index !== -1) {
      collections[index] = collection;
    } else {
      collections.push(collection);
    }
    storage.set(STORAGE_KEYS.COLLECTIONS, collections);
    return collection;
  },

  // --- SETTINGS ---
  getSettings: async (): Promise<SystemSettings> => {
    await delay(100);
    return storage.get<SystemSettings>(STORAGE_KEYS.SETTINGS, defaultSystemSettings);
  },

  saveSettings: async (settings: SystemSettings): Promise<SystemSettings> => {
    await delay(200);
    storage.set(STORAGE_KEYS.SETTINGS, settings);
    return settings;
  },

  // --- AUDIT LOGS ---
  getAuditLogs: async (): Promise<AuditLog[]> => {
    await delay(100);
    return storage.get<AuditLog[]>(STORAGE_KEYS.AUDIT_LOGS, mockAuditLogs);
  },

  recordAuditLog: async (log: Omit<AuditLog, 'id' | 'timestamp' | 'ipAddress'>): Promise<void> => {
    const logs = storage.get<AuditLog[]>(STORAGE_KEYS.AUDIT_LOGS, mockAuditLogs);
    const now = new Date();
    const formatted = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0].substring(0, 5)}`;
    const newEntry: AuditLog = {
      ...log,
      id: `aud-${Date.now()}`,
      timestamp: formatted,
      ipAddress: '197.38.112.44',
    };
    logs.unshift(newEntry);
    storage.set(STORAGE_KEYS.AUDIT_LOGS, logs);
  },

  // --- ADMIN USERS (SUPER ADMIN) ---
  getAdminUsers: async (): Promise<AdminUser[]> => {
    await delay(100);
    return mockAdminUsers;
  },

  // --- REPORTS & ANALYTICS ---
  getReportsData: async () => {
    await delay(200);
    const orders = storage.get(STORAGE_KEYS.ORDERS, mockOrders);
    const products = storage.get(STORAGE_KEYS.PRODUCTS, mockProducts);

    const totalSales = orders
      .filter((o: any) => o.orderStatus !== 'Cancelled' && o.orderStatus !== 'Failed Delivery')
      .reduce((sum: number, o: any) => sum + o.total, 0);

    const pendingConfirmation = orders.filter((o: any) => o.orderStatus === 'Pending Confirmation').length;
    const pendingCollection = orders
      .filter((o: any) => o.paymentStatus === 'Pending Collection' && o.orderStatus !== 'Cancelled')
      .reduce((sum: number, o: any) => sum + o.total, 0);
    const deliveredCount = orders.filter((o: any) => o.orderStatus === 'Delivered').length;
    const cancelledCount = orders.filter((o: any) => o.orderStatus === 'Cancelled').length;

    // Inventory metrics
    let totalStockUnits = 0;
    let lowStockVariants = 0;
    let outOfStockVariants = 0;

    products.forEach((p: Product) => {
      p.variants.forEach((v) => {
        totalStockUnits += v.stock;
        if (v.stock === 0) outOfStockVariants++;
        else if (v.stock <= 4) lowStockVariants++;
      });
    });

    const salesTimeline: SalesReportData[] = [
      { period: 'Mon', sales: 4200, orders: 3, delivered: 3, cancelled: 0, failed: 0 },
      { period: 'Tue', sales: 6850, orders: 5, delivered: 4, cancelled: 1, failed: 0 },
      { period: 'Wed', sales: 9100, orders: 7, delivered: 6, cancelled: 0, failed: 1 },
      { period: 'Thu', sales: 11400, orders: 8, delivered: 8, cancelled: 0, failed: 0 },
      { period: 'Fri', sales: 18500, orders: 14, delivered: 12, cancelled: 1, failed: 1 },
      { period: 'Sat', sales: 22300, orders: 16, delivered: 14, cancelled: 1, failed: 1 },
      { period: 'Sun', sales: 14200, orders: 10, delivered: 9, cancelled: 0, failed: 0 },
    ];

    return {
      totalSales,
      totalOrders: orders.length,
      deliveredCount,
      cancelledCount,
      pendingConfirmation,
      pendingCollection,
      totalStockUnits,
      lowStockVariants,
      outOfStockVariants,
      salesTimeline,
      bestSellers: products.filter((p: Product) => p.isBestSeller),
    };
  }
};
