import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types/customer';
import { authService } from '../services/authService';

type UserRole = 'customer' | 'admin' | 'superadmin';

interface AuthContextType {
  user: User | null;
  currentRole: UserRole;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  login: (email: string, password?: string) => Promise<User>;
  register: (name: string, email: string, phone: string, password?: string) => Promise<User>;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => void;
  updateProfile: (updated: Partial<User>) => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<UserRole>('customer');

  const refreshUser = async () => {
    try {
      const u = await authService.getCurrentUser();
      if (u) {
        setUser(u);
        const r = (u.role || '').toLowerCase();
        if (r !== 'customer') {
          setCurrentRole(u.role as any);
        }
      }
    } catch (e) {
      console.warn('Could not load user from backend API:', e);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, password?: string): Promise<User> => {
    const loggedUser = await authService.login(email, password);
    setUser(loggedUser);
    const r = (loggedUser.role || '').toLowerCase();
    if (r !== 'customer') {
      setCurrentRole(loggedUser.role as any);
    } else {
      setCurrentRole('customer');
    }
    return loggedUser;
  };

  const register = async (name: string, email: string, phone: string, password?: string): Promise<User> => {
    const newUser = await authService.register({ name, email, phone, password });
    setUser(newUser);
    setCurrentRole('customer');
    return newUser;
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
    setCurrentRole('customer');
  };

  const switchRole = (role: UserRole) => {
    setCurrentRole(role);
    if (user) {
      setUser({ ...user, role });
    }
  };

  const updateProfile = async (updated: Partial<User>) => {
    const res = await authService.updateProfile(updated);
    setUser(res);
  };

  const userRoleStr = (user?.role || currentRole || '').toLowerCase();
  const isAdmin = userRoleStr !== 'customer' && userRoleStr !== '';
  const isSuperAdmin = userRoleStr.includes('super');

  return (
    <AuthContext.Provider
      value={{
        user,
        currentRole,
        isAuthenticated: !!user,
        isAdmin,
        isSuperAdmin,
        login,
        register,
        logout,
        switchRole,
        updateProfile,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
