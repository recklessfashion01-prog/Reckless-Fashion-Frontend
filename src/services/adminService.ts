import { Coupon } from '../types/coupon';
import { Category, Collection } from '../types/product';
import { AdminUser, AuditLog, SystemSettings } from '../types/admin';
import { AppNotification } from '../types/customer';
import { apiFetch } from './api';

export const adminService = {
  // --- COUPONS ---
  getCoupons: async (): Promise<Coupon[]> => {
    return apiFetch<Coupon[]>('/coupons');
  },

  validateCoupon: async (
    code: string,
    subtotal: number,
    productIds: string[] = []
  ): Promise<{ valid: boolean; coupon?: Coupon; error?: string; discountAmount: number }> => {
    return apiFetch('/coupons/validate', {
      method: 'POST',
      body: JSON.stringify({
        code,
        subtotal,
        productIds,
      }),
    });
  },

  saveCoupon: async (coupon: Coupon): Promise<Coupon> => {
    if (coupon.id && !coupon.id.startsWith('coup-new')) {
      return apiFetch<Coupon>(`/coupons/${encodeURIComponent(coupon.id)}`, {
        method: 'PUT',
        body: JSON.stringify(coupon),
      });
    } else {
      return apiFetch<Coupon>('/coupons', {
        method: 'POST',
        body: JSON.stringify(coupon),
      });
    }
  },

  deleteCoupon: async (id: string): Promise<void> => {
    await apiFetch(`/coupons/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  // --- CATEGORIES & COLLECTIONS ---
  saveCategory: async (category: Category): Promise<Category> => {
    if (category.id && !category.id.startsWith('cat-new')) {
      return apiFetch<Category>(`/categories/${encodeURIComponent(category.id)}`, {
        method: 'PUT',
        body: JSON.stringify(category),
      });
    } else {
      return apiFetch<Category>('/categories', {
        method: 'POST',
        body: JSON.stringify(category),
      });
    }
  },

  deleteCategory: async (id: string): Promise<void> => {
    await apiFetch(`/categories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  saveCollection: async (collection: Collection): Promise<Collection> => {
    if (collection.id && !collection.id.startsWith('col-new')) {
      return apiFetch<Collection>(`/collections/${encodeURIComponent(collection.id)}`, {
        method: 'PUT',
        body: JSON.stringify(collection),
      });
    } else {
      return apiFetch<Collection>('/collections', {
        method: 'POST',
        body: JSON.stringify(collection),
      });
    }
  },

  // --- SETTINGS ---
  getSettings: async (): Promise<SystemSettings> => {
    return apiFetch<SystemSettings>('/admin/settings');
  },

  saveSettings: async (settings: SystemSettings): Promise<SystemSettings> => {
    return apiFetch<SystemSettings>('/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
  },

  // --- AUDIT LOGS ---
  getAuditLogs: async (): Promise<AuditLog[]> => {
    return apiFetch<AuditLog[]>('/admin/audit-logs');
  },

  recordAuditLog: async (log: Omit<AuditLog, 'id' | 'timestamp' | 'ipAddress'>): Promise<void> => {
    await apiFetch('/admin/audit-logs', {
      method: 'POST',
      body: JSON.stringify(log),
    });
  },

  // --- ADMIN USERS (SUPER ADMIN) ---
  getAdminUsers: async (): Promise<AdminUser[]> => {
    return apiFetch<AdminUser[]>('/admin/admins');
  },

  createAdminUser: async (data: {
    name: string;
    email: string;
    phone: string;
    role: string;
    password: string;
    permissions?: string[];
  }): Promise<AdminUser> => {
    return apiFetch<AdminUser>('/admin/admins', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  updateAdminUser: async (
    id: string,
    data: Partial<AdminUser> & { password?: string }
  ): Promise<AdminUser> => {
    return apiFetch<AdminUser>(`/admin/admins/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  deleteAdminUser: async (id: string): Promise<void> => {
    await apiFetch(`/admin/admins/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
  },

  // --- REPORTS & ANALYTICS ---
  getReportsData: async () => {
    return apiFetch<any>('/admin/reports');
  },

  // --- NOTIFICATIONS ---
  getNotifications: async (role?: string, userId?: string): Promise<AppNotification[]> => {
    const query = new URLSearchParams();
    if (role) query.append('role', role);
    if (userId) query.append('userId', userId);
    const qs = query.toString();
    return apiFetch<AppNotification[]>(`/notifications${qs ? `?${qs}` : ''}`);
  },

  markNotificationAsRead: async (id: string): Promise<void> => {
    await apiFetch(`/notifications/${encodeURIComponent(id)}/read`, {
      method: 'PATCH',
    });
  },

  createNotification: async (notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>): Promise<AppNotification> => {
    return apiFetch<AppNotification>('/notifications', {
      method: 'POST',
      body: JSON.stringify(notif),
    });
  },

  // --- CUSTOMER CRM & CONTACT VERIFICATION ---
  updateCustomerContact: async (data: {
    customerName: string;
    originalPhone: string;
    newPhone?: string;
    secondaryPhone?: string;
    email?: string;
    governorate: string;
    city: string;
    fullAddress: string;
    apartmentFloor?: string;
    adminNotes?: string;
    adminName?: string;
  }): Promise<{ success: boolean; message: string; ordersUpdated: number }> => {
    return apiFetch<{ success: boolean; message: string; ordersUpdated: number }>('/admin/customers/update-contact', {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }
};
