import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, AppNotification } from '../types/customer';
import { Product, ProductSize } from '../types/product';
import { Coupon } from '../types/coupon';
import { storage, STORAGE_KEYS } from '../services/api';
import { adminService } from '../services/adminService';
import { productService } from '../services/productService';
import { useAuth } from './AuthContext';
import { trackAddToCart, trackAddToWishlist, trackViewContent } from '../utils/metaPixel';

export interface ToastMessage {
  id: string;
  title: string;
  message?: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[];
  notifications: AppNotification[];
  unreadNotifsCount: number;
  appliedCoupon: Coupon | null;
  discountAmount: number;
  isCartOpen: boolean;
  quickViewProduct: Product | null;
  toasts: ToastMessage[];
  
  // Cart calculations
  subtotal: number;
  shippingFee: number;
  grandTotal: number;
  freeShippingThreshold: number;
  amountForFreeShipping: number;

  // Actions
  addToCart: (product: Product, colorName: string, colorHex: string, size: ProductSize, quantity?: number) => boolean;
  updateCartQuantity: (itemId: string, newQuantity: number) => void;
  removeFromCart: (itemId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;

  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  applyCoupon: (code: string) => Promise<{ success: boolean; message: string }>;
  removeCoupon: () => void;

  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  markNotificationAsRead: (id: string) => Promise<void>;
  addNotification: (notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => Promise<void>;
  refreshNotifications: () => Promise<void>;

  showToast: (title: string, message?: string, type?: 'success' | 'error' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartItem[]>(() => storage.get<CartItem[]>(STORAGE_KEYS.CART, []));
  const [wishlist, setWishlist] = useState<string[]>(() => storage.get<string[]>(STORAGE_KEYS.WISHLIST, []));
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [freeShippingMin, setFreeShippingMin] = useState<number>(1500);
  const [standardShippingFee, setStandardShippingFee] = useState<number>(60);
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [discountAmount, setDiscountAmount] = useState<number>(0);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load backend shipping settings on mount (with sessionStorage cache for fast repeat loads)
  useEffect(() => {
    try {
      const cached = sessionStorage.getItem('reckless_settings_cache_v1');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.freeShippingThreshold) setFreeShippingMin(parsed.freeShippingThreshold);
        if (parsed.defaultShippingFee) setStandardShippingFee(parsed.defaultShippingFee);
      }
    } catch {
      // Ignore storage read errors
    }

    adminService.getSettings().then((settings) => {
      if (settings) {
        if (settings.freeShippingThreshold) setFreeShippingMin(settings.freeShippingThreshold);
        if (settings.defaultShippingFee) setStandardShippingFee(settings.defaultShippingFee);
        try {
          sessionStorage.setItem(
            'reckless_settings_cache_v1',
            JSON.stringify({
              freeShippingThreshold: settings.freeShippingThreshold,
              defaultShippingFee: settings.defaultShippingFee,
            })
          );
        } catch {
          // Ignore storage quota errors
        }
      }
    }).catch((err) => console.warn('Could not load backend settings:', err));
  }, []);

  // Only fetch notifications when a user is signed in (not needed for anonymous shoppers)
  useEffect(() => {
    if (user) {
      refreshNotifications();
    } else {
      setNotifications([]);
    }
  }, [user?.id]);

  const refreshNotifications = async () => {
    try {
      const data = await adminService.getNotifications();
      if (data) {
        setNotifications(data);
      }
    } catch (e) {
      console.warn('Could not load notifications from backend:', e);
    }
  };

  // Sync cart & wishlist with LocalStorage
  useEffect(() => {
    storage.set(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    storage.set(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  // Toast helper
  const showToast = (title: string, message?: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    const newToast: ToastMessage = { id, title, message, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + (item.salePrice || item.price) * item.quantity, 0);
  const shippingFee = subtotal >= freeShippingMin || subtotal === 0 ? 0 : standardShippingFee;
  const grandTotal = Math.max(0, subtotal - discountAmount + (subtotal > 0 ? shippingFee : 0));
  const amountForFreeShipping = Math.max(0, freeShippingMin - subtotal);

  // Recalculate coupon discount if cart subtotal changes
  useEffect(() => {
    if (appliedCoupon) {
      if (subtotal < appliedCoupon.minOrderAmount) {
        setAppliedCoupon(null);
        setDiscountAmount(0);
        showToast('Coupon Removed', `Subtotal fell below minimum required (${appliedCoupon.minOrderAmount} EGP)`, 'warning');
      } else {
        if (appliedCoupon.discountType === 'percentage') {
          setDiscountAmount(Math.round((subtotal * appliedCoupon.discountValue) / 100));
        } else {
          setDiscountAmount(Math.min(appliedCoupon.discountValue, subtotal));
        }
      }
    } else {
      setDiscountAmount(0);
    }
  }, [subtotal, appliedCoupon]);

  // Cart actions
  const addToCart = (product: Product, colorName: string, colorHex: string, size: ProductSize, quantity = 1): boolean => {
    const variant = product.variants.find((v) => v.color.toLowerCase() === colorName.toLowerCase() && v.size === size);

    if (!variant || variant.stock <= 0) {
      showToast('Out of Stock', `${product.name} (${colorName} - ${size}) is currently out of stock!`, 'error');
      return false;
    }

    const cartItemId = `${product.id}-${colorName}-${size}`;
    const existing = cart.find((i) => i.id === cartItemId);
    const currentQty = existing ? existing.quantity : 0;
    const nextQty = currentQty + quantity;

    if (nextQty > variant.stock) {
      showToast('Stock Limit Reached', `Only ${variant.stock} units available for this variant.`, 'warning');
      return false;
    }

    if (existing) {
      setCart((prev) =>
        prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: nextQty } : item
        )
      );
    } else {
      const newItem: CartItem = {
        id: cartItemId,
        productId: product.id,
        productName: product.name,
        productSlug: product.slug,
        image: product.images[0] || '',
        color: colorName,
        colorHex,
        size,
        sku: variant.sku,
        price: variant.priceOverride || product.price,
        salePrice: product.salePrice,
        quantity,
        maxStock: variant.stock,
      };
      setCart((prev) => [...prev, newItem]);
    }

    trackAddToCart({
      productId: product.id,
      productName: product.name,
      category: product.category,
      unitPrice: product.salePrice || variant.priceOverride || product.price,
      quantity,
    });

    showToast('Added to Bag', `${product.name} (${colorName} / ${size}) added to your bag.`, 'success');
    setIsCartOpen(true);
    return true;
  };

  const updateCartQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCart((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          if (newQuantity > item.maxStock) {
            showToast('Max Stock Limit', `Only ${item.maxStock} units in stock.`, 'warning');
            return { ...item, quantity: item.maxStock };
          }
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((i) => i.id !== itemId));
    showToast('Item Removed', 'Product removed from your bag.', 'info');
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setDiscountAmount(0);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  // Wishlist actions
  const toggleWishlist = (productId: string) => {
    const alreadySaved = wishlist.includes(productId);
    if (!alreadySaved) {
      trackAddToWishlist(productId);
    }
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        showToast('Removed from Wishlist', 'Item removed from your saved list.', 'info');
        // Notify backend that favorite was removed
        productService
          .recordProductFavorite(productId, {
            userId: user?.id,
            userName: user?.name,
            userEmail: user?.email,
            isFavorite: false,
          })
          .catch(() => {});
        return prev.filter((id) => id !== productId);
      } else {
        showToast('Saved to Wishlist', 'Item added to your saved streetwear list.', 'success');
        // Notify backend & alert admin in real-time that customer favorited this piece
        productService
          .recordProductFavorite(productId, {
            userId: user?.id,
            userName: user?.name,
            userEmail: user?.email,
            isFavorite: true,
          })
          .then(() => {
            // Refresh admin notifications if an admin is watching
            refreshNotifications();
          })
          .catch(() => {});
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string): boolean => wishlist.includes(productId);

  // Coupons
  const applyCoupon = async (code: string): Promise<{ success: boolean; message: string }> => {
    try {
      const res = await adminService.validateCoupon(code, subtotal, cart.map((i) => i.productId));
      if (res.valid && res.coupon) {
        setAppliedCoupon(res.coupon);
        setDiscountAmount(res.discountAmount);
        showToast('Promo Code Applied!', `Discount applied: -${res.discountAmount} EGP`, 'success');
        return { success: true, message: `Code ${res.coupon.code} applied!` };
      } else {
        showToast('Coupon Failed', res.error || 'Invalid coupon code', 'error');
        return { success: false, message: res.error || 'Invalid code' };
      }
    } catch (e: any) {
      showToast('Coupon Error', e.message || 'Error validating code', 'error');
      return { success: false, message: e.message || 'Error validating code' };
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    showToast('Coupon Removed', 'Discount removed from bag.', 'info');
  };

  // Quick view
  const openQuickView = (product: Product) => {
    trackViewContent({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      salePrice: product.salePrice,
    });
    setQuickViewProduct(product);
  };
  const closeQuickView = () => setQuickViewProduct(null);

  // Notifications
  const markNotificationAsRead = async (id: string) => {
    try {
      await adminService.markNotificationAsRead(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    } catch {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
      );
    }
  };

  const addNotification = async (notif: Omit<AppNotification, 'id' | 'timestamp' | 'isRead'>) => {
    try {
      const created = await adminService.createNotification(notif);
      setNotifications((prev) => [created, ...prev]);
    } catch {
      const fallback: AppNotification = {
        ...notif,
        id: `notif-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isRead: false,
      };
      setNotifications((prev) => [fallback, ...prev]);
    }
  };

  const unreadNotifsCount = notifications.filter((n) => !n.isRead).length;

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        notifications,
        unreadNotifsCount,
        appliedCoupon,
        discountAmount,
        isCartOpen,
        quickViewProduct,
        toasts,
        subtotal,
        shippingFee,
        grandTotal,
        freeShippingThreshold: freeShippingMin,
        amountForFreeShipping,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        openCart,
        closeCart,
        toggleCart,
        toggleWishlist,
        isInWishlist,
        applyCoupon,
        removeCoupon,
        openQuickView,
        closeQuickView,
        markNotificationAsRead,
        addNotification,
        refreshNotifications,
        showToast,
        removeToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = (): StoreContextType => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
