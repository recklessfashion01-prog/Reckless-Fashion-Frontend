import { ProductSize } from './product';

export type OrderStatus =
  | 'Pending Confirmation'
  | 'Confirmed'
  | 'Preparing'
  | 'Ready for Delivery'
  | 'Out for Delivery'
  | 'Delivered'
  | 'Payment Collected'
  | 'Cancelled'
  | 'No Answer'
  | 'Failed Delivery';

export type CallResult =
  | 'Confirmed'
  | 'No Answer'
  | 'Busy'
  | 'Wrong Number'
  | 'Customer Cancelled'
  | 'Call Back Later';

export interface CallHistoryEntry {
  id: string;
  orderId: string;
  timestamp: string;
  callResult: CallResult;
  internalNote: string; // Internal only, NEVER exposed to customer
  adminName: string;
  adminId: string;
}

export interface ShippingAddress {
  fullName: string;
  phoneNumber: string;
  secondaryPhone?: string;
  governorate: string; // e.g., 'Cairo', 'Giza', 'Alexandria', 'Mansoura', 'Dakahlia', 'Red Sea'
  city: string;
  fullAddress: string;
  apartmentFloor: string;
  notes?: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  image: string;
  color: string;
  colorHex: string;
  size: ProductSize;
  sku: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
  isReviewed?: boolean;
}

export interface OrderTimelineStep {
  status: OrderStatus;
  timestamp: string;
  description: string;
  completed: boolean;
  current: boolean;
}

export interface Order {
  id: string; // e.g. "RC-10254"
  userId?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress: ShippingAddress;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  couponCode?: string;
  total: number;
  paymentMethod: 'Cash on Delivery'; // V1 Cash on Delivery only
  paymentStatus: 'Pending Collection' | 'Collected' | 'Refunded';
  orderStatus: OrderStatus;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery: string;
  customerNotes?: string;
  internalNotes: string[]; // Internal admin notes, NEVER visible to customer
  callHistory: CallHistoryEntry[];
  timeline: OrderTimelineStep[];
  confirmedUpdatedInfo?: boolean;
}
