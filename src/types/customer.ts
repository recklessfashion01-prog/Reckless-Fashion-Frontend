import { ProductSize } from './product';

export interface UserAddress {
  id: string;
  title: string; // e.g., 'Home', 'Studio', 'Work'
  isDefault: boolean;
  fullName: string;
  phoneNumber: string;
  governorate: string;
  city: string;
  fullAddress: string;
  apartmentFloor: string;
  notes?: string;
}

export interface WishlistItem {
  id: string;
  productId: string;
  addedAt: string;
}

export interface CartItem {
  id: string; // unique cart item id (productId + color + size)
  productId: string;
  productName: string;
  productSlug: string;
  image: string;
  color: string;
  colorHex: string;
  size: ProductSize;
  sku: string;
  price: number;
  salePrice?: number;
  quantity: number;
  maxStock: number;
}

export type NotificationType =
  | 'Order Placed'
  | 'Order Confirmed'
  | 'Order Confirmation'
  | 'Order Update'
  | 'Order Preparing'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Exclusive Drop'
  | 'New Order'
  | 'Low Stock'
  | 'New Review'
  | 'Customer Favorite'
  | 'Security Alert';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  timestamp: string;
  isRead: boolean;
  link?: string;
  targetRole: 'customer' | 'admin' | 'all';
  userId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'admin' | 'superadmin';
  avatar?: string;
  createdAt: string;
  addresses: UserAddress[];
  savedSizes?: {
    tops: ProductSize;
    bottoms: ProductSize;
  };
}
