import { create } from 'zustand';
import { greenBuddyApi } from '@/src/shared/api/greenBuddyApi';

interface UserPreferences {
  notifications: boolean;
  darkMode: boolean;
  theme: 'light' | 'dark';
}

interface UserStore {
  isLoggedIn: boolean;
  user: { name: string; email: string } | null;
  preferences: UserPreferences;
  isAuthLoading: boolean;
  authError: string | null;
  setLoggedIn: (logged: boolean) => void;
  setUser: (user: { name: string; email: string } | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<{ name: string; email: string }>) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  isLoggedIn: false,
  user: null,
  isAuthLoading: false,
  authError: null,
  preferences: {
    notifications: true,
    darkMode: true,
    theme: 'dark',
  },

  setLoggedIn: (logged) => {
    set({ isLoggedIn: logged });
  },

  setUser: (user) => {
    set({ user });
  },

  login: async (email, password) => {
    set({ isAuthLoading: true, authError: null });
    try {
      const response = await greenBuddyApi.login(email, password);
      set({
        isLoggedIn: true,
        user: response.user,
        isAuthLoading: false,
      });
    } catch (error) {
      set({
        isAuthLoading: false,
        authError: error instanceof Error ? error.message : 'Failed to login',
      });
      throw error;
    }
  },

  register: async (name, email, password) => {
    set({ isAuthLoading: true, authError: null });
    try {
      const response = await greenBuddyApi.register(name, email, password);
      set({
        isLoggedIn: true,
        user: response.user,
        isAuthLoading: false,
      });
    } catch (error) {
      set({
        isAuthLoading: false,
        authError: error instanceof Error ? error.message : 'Failed to register',
      });
      throw error;
    }
  },

  logout: () => {
    greenBuddyApi.logout();
    set({ isLoggedIn: false, user: null, authError: null });
  },

  updateUser: (updates) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updates } : null,
    }));
  },

  updatePreferences: (prefs) => {
    set((state) => ({
      preferences: { ...state.preferences, ...prefs },
    }));
  },
}));
