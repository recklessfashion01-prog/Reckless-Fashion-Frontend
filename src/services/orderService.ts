import { Order, OrderStatus, CallResult } from '../types/order';
import { apiFetch } from './api';

export const orderService = {
  getOrders: async (status?: string, search?: string): Promise<Order[]> => {
    const query = new URLSearchParams();
    if (status && status !== 'all') query.append('status', status);
    if (search) query.append('search', search);
    const qs = query.toString();
    return apiFetch<Order[]>(`/orders${qs ? `?${qs}` : ''}`);
  },

  getOrderById: async (orderId: string): Promise<Order | undefined> => {
    try {
      return await apiFetch<Order>(`/orders/${encodeURIComponent(orderId)}`);
    } catch {
      return undefined;
    }
  },

  trackOrder: async (orderId: string, phone?: string): Promise<Order | undefined> => {
    try {
      const query = new URLSearchParams({ orderId });
      if (phone) query.append('phone', phone);
      return await apiFetch<Order>(`/orders/track?${query.toString()}`);
    } catch {
      return undefined;
    }
  },

  getUserOrders: async (userId: string, userPhone?: string): Promise<Order[]> => {
    try {
      const query = new URLSearchParams();
      if (userPhone) query.append('phone', userPhone);
      const qs = query.toString();
      return await apiFetch<Order[]>(`/orders/user/${encodeURIComponent(userId)}${qs ? `?${qs}` : ''}`);
    } catch {
      return [];
    }
  },

  createOrder: async (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'callHistory' | 'timeline' | 'paymentStatus' | 'internalNotes'>): Promise<Order> => {
    return apiFetch<Order>('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  updateOrderStatus: async (orderId: string, newStatus: OrderStatus, adminName = 'Admin'): Promise<Order> => {
    return apiFetch<Order>(`/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status: newStatus, adminName }),
    });
  },

  logCallCustomer: async (
    orderId: string,
    callResult: CallResult,
    internalNote: string,
    adminName: string,
    adminId: string,
    nextStatus?: OrderStatus
  ): Promise<Order> => {
    return apiFetch<Order>(`/orders/${encodeURIComponent(orderId)}/call`, {
      method: 'POST',
      body: JSON.stringify({
        callResult,
        internalNote,
        adminName,
        adminId,
        nextStatus,
      }),
    });
  },

  addInternalNote: async (orderId: string, note: string, adminName: string): Promise<Order> => {
    return apiFetch<Order>(`/orders/${encodeURIComponent(orderId)}/note`, {
      method: 'POST',
      body: JSON.stringify({ note, adminName }),
    });
  },

  updateOrderContactInfo: async (
    orderId: string,
    data: {
      customerName?: string;
      customerPhone: string;
      customerEmail?: string;
      shippingAddress: any;
      customerNotes?: string;
      requestRedelivery?: boolean;
      updatedBy?: string;
    }
  ): Promise<Order> => {
    return apiFetch<Order>(`/orders/${encodeURIComponent(orderId)}/contact-info`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  sendFailedDeliveryAlert: async (orderId: string): Promise<{ success: boolean; message: string }> => {
    return apiFetch<{ success: boolean; message: string }>(`/orders/${encodeURIComponent(orderId)}/send-failed-delivery-alert`, {
      method: 'POST',
    });
  }
};

