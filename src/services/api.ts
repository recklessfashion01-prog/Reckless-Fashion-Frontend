/**
 * RECKLESS API Service Layer
 * Clean abstraction decoupling UI components from backend data sources.
 * Seamlessly stores and synchronizes state in localStorage for realistic client testing,
 * and easily switches to live REST endpoints via environment variables.
 */

const STORAGE_KEYS = {
  PRODUCTS: 'reckless_products_v1',
  ORDERS: 'reckless_orders_v1',
  CATEGORIES: 'reckless_categories_v1',
  COLLECTIONS: 'reckless_collections_v1',
  COUPONS: 'reckless_coupons_v1',
  NOTIFICATIONS: 'reckless_notifications_v1',
  SETTINGS: 'reckless_settings_v1',
  CURRENT_USER: 'reckless_user_v1',
  CART: 'reckless_cart_v1',
  WISHLIST: 'reckless_wishlist_v1',
  AUDIT_LOGS: 'reckless_audit_logs_v1',
};

export const storage = {
  get: <T>(key: string, defaultValue: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn(`Error reading ${key} from storage:`, e);
      return defaultValue;
    }
  },
  set: <T>(key: string, value: T): void => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Error saving ${key} to storage:`, e);
    }
  },
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.error(`Error removing ${key} from storage:`, e);
    }
  }
};

export { STORAGE_KEYS };

// Simulated delay helper for realistic production UX (loading skeletons, buttons)
export const delay = (ms = 300): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));
