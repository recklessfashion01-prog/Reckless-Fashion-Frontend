import { User, UserAddress } from '../types/customer';
import { apiFetch, storage, STORAGE_KEYS } from './api';

export const authService = {
  getCurrentUser: async (): Promise<User | null> => {
    try {
      const storedEmail = storage.get<string | null>(STORAGE_KEYS.CURRENT_USER_EMAIL, null);
      if (!storedEmail) {
        return null;
      }
      const url = `/auth/me?email=${encodeURIComponent(storedEmail)}`;
      const user = await apiFetch<User>(url);
      if (user?.email) {
        storage.set(STORAGE_KEYS.CURRENT_USER_EMAIL, user.email);
      }
      return user;
    } catch (e) {
      console.warn('Could not fetch current user from backend:', e);
      return null;
    }
  },

  login: async (email: string, password?: string): Promise<User> => {
    const user = await apiFetch<User>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: email.trim(), password }),
    });
    storage.set(STORAGE_KEYS.CURRENT_USER_EMAIL, user.email);
    return user;
  },

  register: async (userData: { name: string; email: string; phone: string; password?: string }): Promise<User> => {
    const user = await apiFetch<User>('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: userData.name.trim(),
        email: userData.email.trim(),
        phone: userData.phone.trim(),
        password: userData.password,
      }),
    });
    storage.set(STORAGE_KEYS.CURRENT_USER_EMAIL, user.email);
    return user;
  },

  logout: async (): Promise<void> => {
    storage.remove(STORAGE_KEYS.CURRENT_USER_EMAIL);
  },

  updateProfile: async (updated: Partial<User>): Promise<User> => {
    const storedEmail = storage.get<string | null>(STORAGE_KEYS.CURRENT_USER_EMAIL, null);
    const emailParam = storedEmail ? `?email=${encodeURIComponent(storedEmail)}` : '';
    const user = await apiFetch<User>(`/auth/profile${emailParam}`, {
      method: 'PUT',
      body: JSON.stringify(updated),
    });
    if (user?.email) {
      storage.set(STORAGE_KEYS.CURRENT_USER_EMAIL, user.email);
    }
    return user;
  },

  saveAddress: async (address: UserAddress): Promise<UserAddress[]> => {
    const storedEmail = storage.get<string>(STORAGE_KEYS.CURRENT_USER_EMAIL, 'karim.street@reckless.eg');
    return apiFetch<UserAddress[]>(`/auth/addresses?email=${encodeURIComponent(storedEmail || '')}`, {
      method: 'POST',
      body: JSON.stringify(address),
    });
  },

  deleteAddress: async (addressId: string): Promise<UserAddress[]> => {
    const storedEmail = storage.get<string>(STORAGE_KEYS.CURRENT_USER_EMAIL, 'karim.street@reckless.eg');
    return apiFetch<UserAddress[]>(`/auth/addresses/${encodeURIComponent(addressId)}?email=${encodeURIComponent(storedEmail || '')}`, {
      method: 'DELETE',
    });
  },

  getAllUsers: async (): Promise<User[]> => {
    return apiFetch<User[]>('/auth/users');
  },

  forgotPassword: async (email: string): Promise<{ success: boolean; email: string; fromEmail: string; message: string }> => {
    return apiFetch<{ success: boolean; email: string; fromEmail: string; message: string }>('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email: email.trim() }),
    });
  },

  resetPassword: async (email: string, code: string, newPassword: string): Promise<{ success: boolean; message: string; user?: User }> => {
    return apiFetch<{ success: boolean; message: string; user?: User }>('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({
        email: email.trim(),
        code: code.trim(),
        newPassword: newPassword.trim(),
      }),
    });
  }
};
