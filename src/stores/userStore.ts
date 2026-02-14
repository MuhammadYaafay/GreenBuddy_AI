import { create } from 'zustand';

interface UserPreferences {
  notifications: boolean;
  darkMode: boolean;
  theme: 'light' | 'dark';
}

interface UserStore {
  isLoggedIn: boolean;
  user: { name: string; email: string } | null;
  preferences: UserPreferences;
  setLoggedIn: (logged: boolean) => void;
  setUser: (user: { name: string; email: string } | null) => void;
  updateUser: (updates: Partial<{ name: string; email: string }>) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
}

export const useUserStore = create<UserStore>((set) => ({
  isLoggedIn: false,
  user: null,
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
