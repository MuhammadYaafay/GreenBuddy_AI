import { create } from 'zustand';
import { greenBuddyApi } from '@/src/shared/api/greenBuddyApi';

interface UserPreferences {
  notifications: boolean;
  darkMode: boolean;
  theme: 'light' | 'dark';
}

interface UserStore {
  isLoggedIn: boolean;
  user: { name: string; email: string; image?: string; createdAt?: string } | null;
  preferences: UserPreferences;
  isAuthLoading: boolean;
  authError: string | null;
  clearAuthError: () => void;
  setLoggedIn: (logged: boolean) => void;
  setUser: (user: { name: string; email: string; image?: string; createdAt?: string } | null) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  loadProfile: () => Promise<void>;
  logout: () => void;
  updateUser: (updates: Partial<{ name: string; email: string; image?: string }>) => Promise<void>;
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

  clearAuthError: () => {
    set({ authError: null });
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
        user: {
          name: response.user.name,
          email: response.user.email,
          image: response.user.image ?? undefined,
        },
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
        user: {
          name: response.user.name,
          email: response.user.email,
          image: response.user.image ?? undefined,
        },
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

  loadProfile: async () => {
    try {
      const profile = await greenBuddyApi.getMyProfile();
      set((state) => ({
        user: {
          name: profile.name,
          email: profile.email,
          image: profile.image ?? undefined,
          createdAt: profile.created_at,
        },
        preferences: {
          ...state.preferences,
          ...profile.preferences,
        },
      }));
    } catch {
      // Keep existing auth user state if profile load fails.
    }
  },

  logout: () => {
    greenBuddyApi.logout();
    set({ isLoggedIn: false, user: null, authError: null });
  },

  updateUser: async (updates) => {
    const profile = await greenBuddyApi.updateMyProfile(updates);
    set((state) => ({
      user: {
        name: profile.name,
        email: profile.email,
        image: profile.image ?? undefined,
        createdAt: profile.created_at,
      },
      preferences: {
        ...state.preferences,
        ...profile.preferences,
      },
    }));
  },

  updatePreferences: (prefs) => {
    set((state) => ({
      preferences: { ...state.preferences, ...prefs },
    }));
  },
}));
