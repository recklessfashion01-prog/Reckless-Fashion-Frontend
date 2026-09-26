import { User } from '../types/customer';
import { AdminUser, SystemSettings } from '../types/admin';

export const mockCustomerUser: User = {
  id: 'usr-demo-01',
  name: 'Karim Mostafa',
  email: 'karim.street@reckless.eg',
  phone: '01012345678',
  role: 'customer',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
  createdAt: '2026-08-01',
  addresses: [
    {
      id: 'addr-1',
      title: 'Studio / Main Address',
      isDefault: true,
      fullName: 'Karim Mostafa',
      phoneNumber: '01012345678',
      governorate: 'Cairo',
      city: 'New Cairo, 5th Settlement',
      fullAddress: 'Building 14, Street 90 South, District 3',
      apartmentFloor: 'Apt 402, 4th Floor',
      notes: 'Call before arrival, gate access code 4492'
    },
    {
      id: 'addr-2',
      title: 'Zamalek Office',
      isDefault: false,
      fullName: 'Karim Mostafa',
      phoneNumber: '01012345678',
      governorate: 'Cairo',
      city: 'Zamalek',
      fullAddress: '22 Brazil Street, 2nd Floor',
      apartmentFloor: 'Studio 2B',
      notes: 'Leave at reception with security if not available'
    }
  ],
  savedSizes: {
    tops: 'L',
    bottoms: 'L'
  }
};

export const mockAdminUsers: AdminUser[] = [
  {
    id: 'adm-01',
    name: 'Ziad (Super Admin)',
    email: 'ziad.admin@reckless.eg',
    phone: '01099887766',
    role: 'Super Admin',
    isActive: true,
    createdAt: '2026-01-01',
    lastLogin: '2026-09-26 13:45',
    permissions: [
      'all',
      'manage_orders',
      'call_customers',
      'manage_products',
      'manage_inventory',
      'manage_coupons',
      'manage_reviews',
      'view_reports',
      'manage_admins',
      'system_settings'
    ]
  },
  {
    id: 'adm-02',
    name: 'Sarah (Fulfillment Agent)',
    email: 'sarah.ops@reckless.eg',
    phone: '01122334455',
    role: 'Fulfillment Agent',
    isActive: true,
    createdAt: '2026-03-15',
    lastLogin: '2026-09-26 12:10',
    permissions: [
      'manage_orders',
      'call_customers',
      'manage_inventory'
    ]
  },
  {
    id: 'adm-03',
    name: 'Omar (Store Manager)',
    email: 'omar.mgmt@reckless.eg',
    phone: '01233445566',
    role: 'Store Manager',
    isActive: true,
    createdAt: '2026-02-10',
    lastLogin: '2026-09-25 18:30',
    permissions: [
      'manage_orders',
      'call_customers',
      'manage_products',
      'manage_inventory',
      'manage_coupons',
      'manage_reviews',
      'view_reports'
    ]
  }
];

export const defaultSystemSettings: SystemSettings = {
  storeName: 'RECKLESS',
  tagline: 'LOUD, YOUNG, RECKLESS',
  supportPhone: '+20 100 000 7325',
  supportEmail: 'orders@reckless.eg',
  currency: 'EGP',
  freeShippingThreshold: 1500,
  defaultShippingFee: 60,
  governorateShippingFees: {
    'Cairo': 50,
    'Giza': 50,
    'Alexandria': 65,
    'Dakahlia / Mansoura': 70,
    'Gharbia / Tanta': 70,
    'Sharqia / Zagazig': 70,
    'Qalyubia': 60,
    'Port Said / Suez': 80,
    'Red Sea / Hurghada': 110,
    'South Sinai / Sharm': 120,
    'Upper Egypt (Asyut, Sohag, Luxor, Aswan)': 100,
  },
  announcementText: 'DROP 01 RESTOCKED /// FREE EXPRESS DELIVERY OVER 1,500 EGP /// CASH ON DELIVERY NATIONWIDE',
  announcementActive: true,
  orderPrefix: 'RC-',
  allowGuestCheckout: true,
};
