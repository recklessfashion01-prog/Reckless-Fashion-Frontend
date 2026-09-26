import { User, UserAddress } from '../types/customer';
import { mockCustomerUser } from '../data/mockUsers';
import { storage, STORAGE_KEYS, delay } from './api';

export const authService = {
  getCurrentUser: async (): Promise<User | null> => {
    await delay(100);
    return storage.get<User | null>(STORAGE_KEYS.CURRENT_USER, mockCustomerUser);
  },

  login: async (email: string): Promise<User> => {
    await delay(300);
    let user = storage.get<User | null>(STORAGE_KEYS.CURRENT_USER, mockCustomerUser);
    if (!user) {
      user = {
        ...mockCustomerUser,
        email,
      };
    }
    storage.set(STORAGE_KEYS.CURRENT_USER, user);
    return user;
  },

  register: async (userData: { name: string; email: string; phone: string }): Promise<User> => {
    await delay(400);
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      role: 'customer',
      createdAt: new Date().toISOString().split('T')[0],
      addresses: [],
    };
    storage.set(STORAGE_KEYS.CURRENT_USER, newUser);
    return newUser;
  },

  logout: async (): Promise<void> => {
    await delay(100);
    storage.remove(STORAGE_KEYS.CURRENT_USER);
  },

  updateProfile: async (updated: Partial<User>): Promise<User> => {
    await delay(200);
    const current = storage.get<User>(STORAGE_KEYS.CURRENT_USER, mockCustomerUser);
    const merged = { ...current, ...updated };
    storage.set(STORAGE_KEYS.CURRENT_USER, merged);
    return merged;
  },

  saveAddress: async (address: UserAddress): Promise<UserAddress[]> => {
    await delay(200);
    const user = storage.get<User>(STORAGE_KEYS.CURRENT_USER, mockCustomerUser);
    let addresses = user.addresses ? [...user.addresses] : [];

    if (address.isDefault) {
      addresses = addresses.map((a) => ({ ...a, isDefault: false }));
    }

    const index = addresses.findIndex((a) => a.id === address.id);
    if (index !== -1) {
      addresses[index] = address;
    } else {
      addresses.push(address);
    }

    user.addresses = addresses;
    storage.set(STORAGE_KEYS.CURRENT_USER, user);
    return addresses;
  },

  deleteAddress: async (addressId: string): Promise<UserAddress[]> => {
    await delay(150);
    const user = storage.get<User>(STORAGE_KEYS.CURRENT_USER, mockCustomerUser);
    user.addresses = (user.addresses || []).filter((a) => a.id !== addressId);
    storage.set(STORAGE_KEYS.CURRENT_USER, user);
    return user.addresses;
  }
};
