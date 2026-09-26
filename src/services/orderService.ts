import { Order, OrderStatus, CallResult, CallHistoryEntry } from '../types/order';
import { mockOrders } from '../data/mockOrders';
import { storage, STORAGE_KEYS, delay } from './api';

export const orderService = {
  getOrders: async (): Promise<Order[]> => {
    await delay(150);
    return storage.get<Order[]>(STORAGE_KEYS.ORDERS, mockOrders);
  },

  getOrderById: async (orderId: string): Promise<Order | undefined> => {
    await delay(100);
    const orders = storage.get<Order[]>(STORAGE_KEYS.ORDERS, mockOrders);
    return orders.find((o) => o.id.toLowerCase() === orderId.toLowerCase());
  },

  trackOrder: async (orderId: string, phone?: string): Promise<Order | undefined> => {
    await delay(200);
    const orders = storage.get<Order[]>(STORAGE_KEYS.ORDERS, mockOrders);
    const cleanId = orderId.trim().toLowerCase();
    
    return orders.find((o) => {
      const matchId = o.id.toLowerCase() === cleanId;
      if (!matchId) return false;
      if (phone && phone.trim()) {
        const cleanPhone = phone.trim();
        return o.customerPhone.includes(cleanPhone) || o.shippingAddress.phoneNumber.includes(cleanPhone);
      }
      return true;
    });
  },

  getUserOrders: async (userId: string, userPhone?: string): Promise<Order[]> => {
    await delay(150);
    const orders = storage.get<Order[]>(STORAGE_KEYS.ORDERS, mockOrders);
    return orders.filter(
      (o) => o.userId === userId || (userPhone && (o.customerPhone === userPhone || o.shippingAddress.phoneNumber === userPhone))
    );
  },

  createOrder: async (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'callHistory' | 'timeline' | 'paymentStatus' | 'internalNotes'>): Promise<Order> => {
    await delay(400);
    const orders = storage.get<Order[]>(STORAGE_KEYS.ORDERS, mockOrders);
    
    // Generate order ID e.g. RC-10255
    const nextNumber = 10255 + orders.length;
    const newOrderId = `RC-${nextNumber}`;
    const now = new Date();
    const formattedDate = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0].substring(0, 5)}`;

    const newOrder: Order = {
      ...orderData,
      id: newOrderId,
      paymentMethod: 'Cash on Delivery',
      paymentStatus: 'Pending Collection',
      orderStatus: 'Pending Confirmation',
      createdAt: formattedDate,
      updatedAt: formattedDate,
      estimatedDelivery: '2-4 Business Days',
      internalNotes: ['Order received via website. Awaiting telephone confirmation.'],
      callHistory: [],
      timeline: [
        {
          status: 'Pending Confirmation',
          timestamp: formattedDate,
          description: 'Order placed successfully. Our team will contact you shortly to confirm your order.',
          completed: true,
          current: true,
        },
        {
          status: 'Confirmed',
          timestamp: 'Pending',
          description: 'Phone confirmation with customer.',
          completed: false,
          current: false,
        },
        {
          status: 'Preparing',
          timestamp: 'Pending',
          description: 'Garments quality-checked and prepared for dispatch.',
          completed: false,
          current: false,
        },
        {
          status: 'Out for Delivery',
          timestamp: 'Pending',
          description: 'Handed to courier for delivery.',
          completed: false,
          current: false,
        },
        {
          status: 'Delivered',
          timestamp: 'Pending',
          description: 'Delivery and Cash collection.',
          completed: false,
          current: false,
        }
      ]
    };

    orders.unshift(newOrder);
    storage.set(STORAGE_KEYS.ORDERS, orders);

    return newOrder;
  },

  updateOrderStatus: async (orderId: string, newStatus: OrderStatus, adminName = 'Admin'): Promise<Order> => {
    await delay(200);
    const orders = storage.get<Order[]>(STORAGE_KEYS.ORDERS, mockOrders);
    const orderIndex = orders.findIndex((o) => o.id === orderId);

    if (orderIndex === -1) {
      throw new Error(`Order ${orderId} not found`);
    }

    const order = { ...orders[orderIndex] };
    const now = new Date();
    const formattedDate = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0].substring(0, 5)}`;

    order.orderStatus = newStatus;
    order.updatedAt = formattedDate;

    if (newStatus === 'Delivered' || newStatus === 'Payment Collected') {
      order.paymentStatus = 'Collected';
    }

    // Update timeline
    let foundMatch = false;
    order.timeline = order.timeline.map((step) => {
      if (step.status === newStatus) {
        foundMatch = true;
        return { ...step, completed: true, current: true, timestamp: formattedDate };
      }
      return { ...step, current: false };
    });

    if (!foundMatch) {
      order.timeline.push({
        status: newStatus,
        timestamp: formattedDate,
        description: `Status updated to ${newStatus} by ${adminName}`,
        completed: true,
        current: true,
      });
    }

    orders[orderIndex] = order;
    storage.set(STORAGE_KEYS.ORDERS, orders);

    return order;
  },

  logCallCustomer: async (
    orderId: string,
    callResult: CallResult,
    internalNote: string,
    adminName: string,
    adminId: string,
    nextStatus?: OrderStatus
  ): Promise<Order> => {
    await delay(300);
    const orders = storage.get<Order[]>(STORAGE_KEYS.ORDERS, mockOrders);
    const orderIndex = orders.findIndex((o) => o.id === orderId);

    if (orderIndex === -1) {
      throw new Error(`Order ${orderId} not found`);
    }

    const order = { ...orders[orderIndex] };
    const now = new Date();
    const formattedDate = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0].substring(0, 5)}`;

    const newCallEntry: CallHistoryEntry = {
      id: `call-${Date.now()}`,
      orderId,
      timestamp: formattedDate,
      callResult,
      internalNote,
      adminName,
      adminId,
    };

    order.callHistory = [newCallEntry, ...order.callHistory];
    
    // Also append to internal notes
    if (internalNote.trim()) {
      order.internalNotes.push(`[${formattedDate}] Call result: ${callResult} — Note: ${internalNote} (by ${adminName})`);
    }

    // Automatically update status if requested or standard mapped
    if (nextStatus) {
      order.orderStatus = nextStatus;
      order.updatedAt = formattedDate;
    } else if (callResult === 'Confirmed' && order.orderStatus === 'Pending Confirmation') {
      order.orderStatus = 'Confirmed';
      order.updatedAt = formattedDate;
    } else if (callResult === 'No Answer') {
      order.orderStatus = 'No Answer';
      order.updatedAt = formattedDate;
    } else if (callResult === 'Customer Cancelled') {
      order.orderStatus = 'Cancelled';
      order.updatedAt = formattedDate;
    }

    orders[orderIndex] = order;
    storage.set(STORAGE_KEYS.ORDERS, orders);

    return order;
  },

  addInternalNote: async (orderId: string, note: string, adminName: string): Promise<Order> => {
    await delay(150);
    const orders = storage.get<Order[]>(STORAGE_KEYS.ORDERS, mockOrders);
    const orderIndex = orders.findIndex((o) => o.id === orderId);

    if (orderIndex === -1) {
      throw new Error(`Order ${orderId} not found`);
    }

    const order = { ...orders[orderIndex] };
    const now = new Date();
    const formattedDate = `${now.toISOString().split('T')[0]} ${now.toTimeString().split(' ')[0].substring(0, 5)}`;

    order.internalNotes.push(`[${formattedDate}] ${note} (by ${adminName})`);
    orders[orderIndex] = order;
    storage.set(STORAGE_KEYS.ORDERS, orders);

    return order;
  }
};
