import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types/customer';
import { mockCustomerUser } from '../data/mockUsers';
import { authService } from '../services/authService';

type UserRole = 'customer' | 'admin' | 'superadmin';

interface AuthContextType {
  user: User | null;
  currentRole: UserRole;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  login: (email: string) => Promise<void>;
  register: (name: string, email: string, phone: string) => Promise<void>;
  logout: () => Promise<void>;
  switchRole: (role: UserRole) => void;
  updateProfile: (updated: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(mockCustomerUser);
  const [currentRole, setCurrentRole] = useState<UserRole>('customer');

  useEffect(() => {
    authService.getCurrentUser().then((u) => {
      if (u) {
        setUser(u);
      }
    });
  }, []);

  const login = async (email: string) => {
    const loggedUser = await authService.login(email);
    setUser(loggedUser);
  };

  const register = async (name: string, email: string, phone: string) => {
    const newUser = await authService.register({ name, email, phone });
    setUser(newUser);
  };

  const logout = async () => {
    await authService.logout();
    setUser(null);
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

  return (
    <AuthContext.Provider
      value={{
        user,
        currentRole,
        isAuthenticated: !!user,
        isAdmin: currentRole === 'admin' || currentRole === 'superadmin',
        isSuperAdmin: currentRole === 'superadmin',
        login,
        register,
        logout,
        switchRole,
        updateProfile,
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
