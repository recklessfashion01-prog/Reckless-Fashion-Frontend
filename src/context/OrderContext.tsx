import React, { createContext, useContext, useState, useEffect } from 'react';
import { Order, OrderStatus, CallResult } from '../types/order';
import { orderService } from '../services/orderService';
import { useAuth } from './AuthContext';

interface OrderContextType {
  orders: Order[];
  isLoading: boolean;
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'callHistory' | 'timeline' | 'paymentStatus' | 'internalNotes'>) => Promise<Order>;
  updateOrderStatus: (orderId: string, newStatus: OrderStatus, adminName?: string) => Promise<Order>;
  logCallCustomer: (
    orderId: string,
    callResult: CallResult,
    internalNote: string,
    adminName: string,
    adminId: string,
    nextStatus?: OrderStatus
  ) => Promise<Order>;
  addInternalNote: (orderId: string, note: string, adminName: string) => Promise<Order>;
  updateOrderContactInfo: (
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
  ) => Promise<Order>;
  sendFailedDeliveryAlert: (orderId: string) => Promise<{ success: boolean; message: string }>;
  getOrderById: (orderId: string) => Order | undefined;
  getUserOrders: (userId: string, userPhone?: string) => Order[];
  trackOrder: (orderId: string, phone?: string) => Promise<Order | undefined>;
  refreshOrders: () => Promise<void>;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const refreshOrders = async () => {
    setIsLoading(true);
    try {
      const data = await orderService.getOrders();
      setOrders(data || []);
    } catch (e) {
      console.warn('Could not load orders from backend API:', e);
    } finally {
      setIsLoading(false);
    }
  };

  // Only fetch orders when a user is authenticated (avoids loading all store orders for anonymous visitors)
  useEffect(() => {
    if (user) {
      refreshOrders();
    } else {
      setOrders([]);
    }
  }, [user?.id]);

  const createOrder = async (
    orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt' | 'callHistory' | 'timeline' | 'paymentStatus' | 'internalNotes'>
  ): Promise<Order> => {
    setIsLoading(true);
    try {
      const newOrder = await orderService.createOrder(orderData);
      setOrders((prev) => [newOrder, ...prev]);
      return newOrder;
    } finally {
      setIsLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: OrderStatus, adminName = 'Admin'): Promise<Order> => {
    const updated = await orderService.updateOrderStatus(orderId, newStatus, adminName);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    return updated;
  };

  const logCallCustomer = async (
    orderId: string,
    callResult: CallResult,
    internalNote: string,
    adminName: string,
    adminId: string,
    nextStatus?: OrderStatus
  ): Promise<Order> => {
    const updated = await orderService.logCallCustomer(orderId, callResult, internalNote, adminName, adminId, nextStatus);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    return updated;
  };

  const addInternalNote = async (orderId: string, note: string, adminName: string): Promise<Order> => {
    const updated = await orderService.addInternalNote(orderId, note, adminName);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    return updated;
  };

  const updateOrderContactInfo = async (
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
    const updated = await orderService.updateOrderContactInfo(orderId, data);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    return updated;
  };

  const sendFailedDeliveryAlert = async (orderId: string): Promise<{ success: boolean; message: string }> => {
    return orderService.sendFailedDeliveryAlert(orderId);
  };

  const getOrderById = (orderId: string): Order | undefined => {
    return orders.find((o) => o.id.toLowerCase() === orderId.toLowerCase());
  };

  const getUserOrders = (userId: string, userPhone?: string): Order[] => {
    return orders.filter(
      (o) => o.userId === userId || (userPhone && (o.customerPhone === userPhone || o.shippingAddress.phoneNumber === userPhone))
    );
  };

  const trackOrder = async (orderId: string, phone?: string): Promise<Order | undefined> => {
    return orderService.trackOrder(orderId, phone);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        isLoading,
        createOrder,
        updateOrderStatus,
        logCallCustomer,
        addInternalNote,
        updateOrderContactInfo,
        sendFailedDeliveryAlert,
        getOrderById,
        getUserOrders,
        trackOrder,
        refreshOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = (): OrderContextType => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
};

