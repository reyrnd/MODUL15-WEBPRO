import type { AuthResponse } from '../types/auth';

const STORAGE_KEY = 'auth';

export const authStorage = {
  getToken: (): string | null => authStorage.getSession()?.accessToken ?? null,

  getSession: (): AuthResponse | null => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthResponse;
    } catch {
      return null;
    }
  },

  setSession: (session: AuthResponse) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  },

  clearSession: () => localStorage.removeItem(STORAGE_KEY),
};
