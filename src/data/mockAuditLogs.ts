import { AuditLog } from '../types/admin';
import { AppNotification } from '../types/customer';

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'aud-01',
    adminId: 'adm-01',
    adminName: 'Ziad (Super Admin)',
    adminRole: 'Super Admin',
    action: 'UPDATE_SYSTEM_SETTINGS',
    targetEntity: 'Settings',
    targetId: 'global-settings',
    details: 'Updated free shipping threshold from 1,200 EGP to 1,500 EGP and updated announcement bar copy.',
    timestamp: '2026-09-26 13:40',
    ipAddress: '197.38.112.44'
  },
  {
    id: 'aud-02',
    adminId: 'adm-02',
    adminName: 'Sarah (Fulfillment Agent)',
    adminRole: 'Fulfillment Agent',
    action: 'CALL_CUSTOMER_CONFIRMATION',
    targetEntity: 'Order',
    targetId: 'RC-10254',
    details: 'Logged phone call result "Confirmed" and updated order status to "Out for Delivery".',
    timestamp: '2026-09-26 09:15',
    ipAddress: '197.38.112.92'
  },
  {
    id: 'aud-03',
    adminId: 'adm-03',
    adminName: 'Omar (Store Manager)',
    adminRole: 'Store Manager',
    action: 'UPDATE_INVENTORY_STOCK',
    targetEntity: 'Variant',
    targetId: 'RC-TS01-BLK-M',
    details: 'Adjusted stock quantity from 5 to 12 after warehouse restock intake.',
    timestamp: '2026-09-25 15:20',
    ipAddress: '156.204.88.19'
  },
  {
    id: 'aud-04',
    adminId: 'adm-01',
    adminName: 'Ziad (Super Admin)',
    adminRole: 'Super Admin',
    action: 'CREATE_COUPON',
    targetEntity: 'Coupon',
    targetId: 'DROP01',
    details: 'Created coupon code DROP01 with 15% discount limit 200 redemptions.',
    timestamp: '2026-09-24 10:00',
    ipAddress: '197.38.112.44'
  }
];

export const mockNotifications: AppNotification[] = [
  {
    id: 'notif-1',
    title: 'Order Out For Delivery',
    message: 'Your order #RC-10254 is with our courier and will arrive today between 2 PM - 7 PM.',
    type: 'Out for Delivery',
    timestamp: '2026-09-26 09:15',
    isRead: false,
    link: 'order-tracking',
    targetRole: 'customer',
    userId: 'usr-demo-01'
  },
  {
    id: 'notif-2',
    title: 'New High-Value Order Placed',
    message: 'Order #RC-10252 placed by Nour El-Din Sherif (Total: 2,340 EGP). Phone confirmation pending.',
    type: 'New Order',
    timestamp: '2026-09-26 13:30',
    isRead: false,
    link: 'admin/orders',
    targetRole: 'admin'
  },
  {
    id: 'notif-3',
    title: 'Low Stock Alert: T-Shirts',
    message: 'RECKLESS ARCHIVE OVERSIZED HEAVY TEE (Vintage Off-White / XL) is now OUT OF STOCK (0 units left).',
    type: 'Low Stock',
    timestamp: '2026-09-26 11:00',
    isRead: false,
    link: 'admin/inventory',
    targetRole: 'admin'
  },
  {
    id: 'notif-4',
    title: 'DROP 02 Is Now Live',
    message: 'Explore Chaos Theory capsule collection featuring deconstructed outerwear and acid washes.',
    type: 'Exclusive Drop',
    timestamp: '2026-09-25 18:00',
    isRead: true,
    link: 'shop',
    targetRole: 'customer'
  }
];
