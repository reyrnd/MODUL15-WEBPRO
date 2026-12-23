import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { api } from '../lib/api';
import { authStorage } from '../lib/auth-storage';
import type { AuthResponse, AuthUser, Credentials } from '../types/auth';

interface AuthContextValue {
  user: AuthUser | null;
  login: (credentials: Credentials) => Promise<void>;
  register: (credentials: Credentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() => authStorage.getSession()?.user ?? null);

  const login = async (credentials: Credentials) => {
    const session = await api.post<AuthResponse>('/auth/login', credentials);
    authStorage.setSession(session);
    setUser(session.user);
  };

  const register = async (credentials: Credentials) => {
    const session = await api.post<AuthResponse>('/auth/register', credentials);
    authStorage.setSession(session);
    setUser(session.user);
  };

  const logout = () => {
    authStorage.clearSession();
    setUser(null);
  };

  const value = useMemo(() => ({ user, login, register, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
