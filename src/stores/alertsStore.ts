import { create } from 'zustand';
import type { Alert } from '@/src/features/alerts/data/alerts.mock';
import { alertsData } from '@/src/features/alerts/data/alerts.mock';

interface AlertsStore {
  alerts: Alert[];
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  dismissAlert: (id: string) => void;
  getUnreadCount: () => number;
}

export const useAlertsStore = create<AlertsStore>((set, get) => ({
  alerts: alertsData,

  markAsRead: (id) => {
    set((state) => ({
      alerts: state.alerts.map((alert) =>
        alert.id === id ? { ...alert, isRead: true } : alert
      ),
    }));
  },

  dismissAlert: (id) => {
    set((state) => ({
      alerts: state.alerts.filter((alert) => alert.id !== id),
    }));
  },

  markAllAsRead: () => {
    set((state) => ({
      alerts: state.alerts.map((alert) => ({ ...alert, isRead: true })),
    }));
  },

  getUnreadCount: () => {
    return get().alerts.filter((alert) => !alert.isRead).length;
  },
}));
