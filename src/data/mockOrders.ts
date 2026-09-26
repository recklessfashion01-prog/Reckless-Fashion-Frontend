import { Order } from '../types/order';

export const mockOrders: Order[] = [
  {
    id: 'RC-10254',
    userId: 'usr-demo-01',
    customerName: 'Karim Mostafa',
    customerPhone: '01012345678',
    customerEmail: 'karim.street@reckless.eg',
    shippingAddress: {
      fullName: 'Karim Mostafa',
      phoneNumber: '01012345678',
      governorate: 'Cairo',
      city: 'New Cairo',
      fullAddress: 'Building 14, Street 90 South, District 3',
      apartmentFloor: 'Apt 402, 4th Floor',
      notes: 'Call before delivery, security at gate'
    },
    items: [
      {
        id: 'oi-1',
        productId: 'prod-01',
        productName: 'RECKLESS ARCHIVE OVERSIZED HEAVY TEE',
        productSlug: 'reckless-archive-oversized-heavy-tee',
        image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80',
        color: 'Washed Black',
        colorHex: '#161616',
        size: 'L',
        sku: 'RC-TS01-BLK-L',
        unitPrice: 720,
        quantity: 1,
        totalPrice: 720,
      },
      {
        id: 'oi-2',
        productId: 'prod-02',
        productName: 'CHAOS FRENCH TERRY DISTRESSED HOODIE',
        productSlug: 'chaos-french-terry-distressed-hoodie',
        image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80',
        color: 'Pitch Black',
        colorHex: '#0f0f10',
        size: 'L',
        sku: 'RC-HD02-BLK-L',
        unitPrice: 1450,
        quantity: 1,
        totalPrice: 1450,
      }
    ],
    subtotal: 2170,
    shippingFee: 0, // Free over 1500 EGP
    discountAmount: 217,
    couponCode: 'RECKLESS10',
    total: 1953,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending Collection',
    orderStatus: 'Out for Delivery',
    createdAt: '2026-09-25 14:20',
    updatedAt: '2026-09-26 09:15',
    estimatedDelivery: '2026-09-26 (Today between 2 PM - 7 PM)',
    customerNotes: 'Please call 15 mins before arrival.',
    internalNotes: [
      'Customer verified address by phone on 2026-09-25 16:00.',
      'Package assigned to Courier Bosta Tracking #BST-882910.'
    ],
    callHistory: [
      {
        id: 'ch-1',
        orderId: 'RC-10254',
        timestamp: '2026-09-25 16:00',
        callResult: 'Confirmed',
        internalNote: 'Customer confirmed size L for both items. Advised courier will collect 1,953 EGP cash.',
        adminName: 'Sarah (Fulfillment Agent)',
        adminId: 'adm-02'
      }
    ],
    timeline: [
      { status: 'Pending Confirmation', timestamp: '2026-09-25 14:20', description: 'Order submitted via website', completed: true, current: false },
      { status: 'Confirmed', timestamp: '2026-09-25 16:00', description: 'Phone confirmation completed with customer', completed: true, current: false },
      { status: 'Preparing', timestamp: '2026-09-25 18:30', description: 'Garments quality-inspected and packed in custom RECKLESS dust bag', completed: true, current: false },
      { status: 'Ready for Delivery', timestamp: '2026-09-26 08:00', description: 'Handed over to express courier hub', completed: true, current: false },
      { status: 'Out for Delivery', timestamp: '2026-09-26 09:15', description: 'Courier out on route in New Cairo area', completed: true, current: true },
      { status: 'Delivered', timestamp: 'Pending', description: 'Delivery and Cash on Delivery payment collection', completed: false, current: false }
    ]
  },
  {
    id: 'RC-10253',
    userId: 'usr-demo-01',
    customerName: 'Karim Mostafa',
    customerPhone: '01012345678',
    customerEmail: 'karim.street@reckless.eg',
    shippingAddress: {
      fullName: 'Karim Mostafa',
      phoneNumber: '01012345678',
      governorate: 'Cairo',
      city: 'Zamalek',
      fullAddress: '22 Brazil Street, 2nd Floor',
      apartmentFloor: 'Studio 2B',
      notes: ''
    },
    items: [
      {
        id: 'oi-3',
        productId: 'prod-03',
        productName: 'TACTICAL MULTI-POCKET MODULAR CARGO',
        productSlug: 'tactical-multi-pocket-modular-cargo',
        image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=600&q=80',
        color: 'Tactical Black',
        colorHex: '#111111',
        size: 'M',
        sku: 'RC-CG03-BLK-M',
        unitPrice: 1550,
        quantity: 1,
        totalPrice: 1550,
        isReviewed: false
      }
    ],
    subtotal: 1550,
    shippingFee: 0,
    discountAmount: 0,
    total: 1550,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Collected',
    orderStatus: 'Delivered',
    createdAt: '2026-09-18 11:15',
    updatedAt: '2026-09-20 17:40',
    estimatedDelivery: '2026-09-20',
    customerNotes: 'Deliver between 1 PM and 6 PM',
    internalNotes: [
      'Delivered successfully. Cash 1,550 EGP deposited to treasury.'
    ],
    callHistory: [
      {
        id: 'ch-2',
        orderId: 'RC-10253',
        timestamp: '2026-09-18 13:10',
        callResult: 'Confirmed',
        internalNote: 'Customer confirmed Zamalek address.',
        adminName: 'Omar (Store Manager)',
        adminId: 'adm-03'
      }
    ],
    timeline: [
      { status: 'Pending Confirmation', timestamp: '2026-09-18 11:15', description: 'Order received', completed: true, current: false },
      { status: 'Confirmed', timestamp: '2026-09-18 13:10', description: 'Order confirmed with customer', completed: true, current: false },
      { status: 'Preparing', timestamp: '2026-09-19 10:00', description: 'Item picked and packed', completed: true, current: false },
      { status: 'Out for Delivery', timestamp: '2026-09-20 11:00', description: 'Out for delivery', completed: true, current: false },
      { status: 'Delivered', timestamp: '2026-09-20 17:40', description: 'Delivered & 1,550 EGP collected', completed: true, current: true }
    ]
  },
  {
    id: 'RC-10252',
    customerName: 'Nour El-Din Sherif',
    customerPhone: '01155443322',
    customerEmail: 'nour.sherif@gmail.com',
    shippingAddress: {
      fullName: 'Nour El-Din Sherif',
      phoneNumber: '01155443322',
      governorate: 'Alexandria',
      city: 'Smouha',
      fullAddress: 'Victor Emmanuel Square, Tower 3',
      apartmentFloor: 'Floor 7, Apt 701',
      notes: 'Ring bell twice'
    },
    items: [
      {
        id: 'oi-4',
        productId: 'prod-04',
        productName: 'RECKLESS REVERSIBLE MA-1 BOMBER JACKET',
        productSlug: 'reckless-reversible-ma-1-bomber-jacket',
        image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
        color: 'Midnight Black / Signal Orange',
        colorHex: '#0a0a0a',
        size: 'L',
        sku: 'RC-BM04-BLK-L',
        unitPrice: 2600,
        quantity: 1,
        totalPrice: 2600,
      }
    ],
    subtotal: 2600,
    shippingFee: 0,
    discountAmount: 260,
    couponCode: 'RECKLESS10',
    total: 2340,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending Collection',
    orderStatus: 'Pending Confirmation',
    createdAt: '2026-09-26 13:30',
    updatedAt: '2026-09-26 13:30',
    estimatedDelivery: '2026-09-28',
    customerNotes: 'Please confirm size L measurements before shipping.',
    internalNotes: [
      'Needs confirmation call from support team.'
    ],
    callHistory: [],
    timeline: [
      { status: 'Pending Confirmation', timestamp: '2026-09-26 13:30', description: 'Order submitted. Awaiting phone confirmation.', completed: true, current: true },
      { status: 'Confirmed', timestamp: 'Pending', description: 'Awaiting call with customer', completed: false, current: false }
    ]
  },
  {
    id: 'RC-10251',
    customerName: 'Youssef Gamal',
    customerPhone: '01299881122',
    shippingAddress: {
      fullName: 'Youssef Gamal',
      phoneNumber: '01299881122',
      governorate: 'Giza',
      city: 'Sheikh Zayed, Beverly Hills',
      fullAddress: 'Compound Gate 3, Villa 184',
      apartmentFloor: 'Villa',
      notes: ''
    },
    items: [
      {
        id: 'oi-5',
        productId: 'prod-06',
        productName: 'RECKLESS HEAVY INDUSTRIAL CHAIN & LOCK',
        productSlug: 'reckless-heavy-industrial-chain-lock',
        image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
        color: 'Silver Chrome',
        colorHex: '#d4d4d8',
        size: 'S',
        sku: 'RC-JW06-SLV-ONESIZE',
        unitPrice: 650,
        quantity: 2,
        totalPrice: 1300,
      }
    ],
    subtotal: 1300,
    shippingFee: 50,
    discountAmount: 0,
    total: 1350,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending Collection',
    orderStatus: 'Preparing',
    createdAt: '2026-09-26 10:15',
    updatedAt: '2026-09-26 11:30',
    estimatedDelivery: '2026-09-27',
    internalNotes: [
      'Customer confirmed phone order promptly. Added custom gift packaging.'
    ],
    callHistory: [
      {
        id: 'ch-3',
        orderId: 'RC-10251',
        timestamp: '2026-09-26 10:45',
        callResult: 'Confirmed',
        internalNote: 'Customer confirmed 2 units of silver chain.',
        adminName: 'Sarah (Fulfillment Agent)',
        adminId: 'adm-02'
      }
    ],
    timeline: [
      { status: 'Pending Confirmation', timestamp: '2026-09-26 10:15', description: 'Order placed', completed: true, current: false },
      { status: 'Confirmed', timestamp: '2026-09-26 10:45', description: 'Confirmed by phone', completed: true, current: false },
      { status: 'Preparing', timestamp: '2026-09-26 11:30', description: 'Packing in warehouse', completed: true, current: true }
    ]
  },
  {
    id: 'RC-10250',
    customerName: 'Hassan Mahmoud',
    customerPhone: '01007766554',
    shippingAddress: {
      fullName: 'Hassan Mahmoud',
      phoneNumber: '01007766554',
      governorate: 'Dakahlia / Mansoura',
      city: 'Mansoura',
      fullAddress: 'Geish Street, beside Stadium',
      apartmentFloor: 'Floor 3',
      notes: ''
    },
    items: [
      {
        id: 'oi-6',
        productId: 'prod-08',
        productName: 'WIDE-LEG RAW EDGE CARPENTER DENIM',
        productSlug: 'wide-leg-raw-edge-carpenter-denim',
        image: 'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=600&q=80',
        color: 'Washed Stone Blue',
        colorHex: '#4b5563',
        size: 'L',
        sku: 'RC-DN08-BLU-L',
        unitPrice: 1750,
        quantity: 1,
        totalPrice: 1750,
      }
    ],
    subtotal: 1750,
    shippingFee: 0,
    discountAmount: 0,
    total: 1750,
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'Pending Collection',
    orderStatus: 'No Answer',
    createdAt: '2026-09-25 18:00',
    updatedAt: '2026-09-26 12:00',
    estimatedDelivery: '2026-09-28',
    internalNotes: [
      'Called 2 times, no answer. Sent automated SMS notification.'
    ],
    callHistory: [
      {
        id: 'ch-4',
        orderId: 'RC-10250',
        timestamp: '2026-09-25 19:30',
        callResult: 'No Answer',
        internalNote: 'Rings out without answer.',
        adminName: 'Sarah (Fulfillment Agent)',
        adminId: 'adm-02'
      },
      {
        id: 'ch-5',
        orderId: 'RC-10250',
        timestamp: '2026-09-26 12:00',
        callResult: 'No Answer',
        internalNote: 'Second attempt no answer. Will retry evening.',
        adminName: 'Omar (Store Manager)',
        adminId: 'adm-03'
      }
    ],
    timeline: [
      { status: 'Pending Confirmation', timestamp: '2026-09-25 18:00', description: 'Order submitted', completed: true, current: false },
      { status: 'No Answer', timestamp: '2026-09-26 12:00', description: 'Customer unreachable on phone', completed: true, current: true }
    ]
  }
];
