import { create } from 'zustand';
import type { XPEvent, UserStats } from '@gerk/shared';
import { get } from '../services/api';

interface XPState {
  stats: UserStats | null;
  events: XPEvent[];
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchStats: () => Promise<void>;
  fetchEvents: () => Promise<void>;
  fetchTimeline: (days: number) => Promise<{ date: string; xp: number }[]>;
}

export const useXPStore = create<XPState>((set) => ({
  stats: null,
  events: [],
  isLoading: false,
  error: null,

  fetchStats: async () => {
    set({ isLoading: true, error: null });
    try {
      const stats = await get<UserStats>('/xp/stats');
      set({ stats, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch XP stats';
      set({ isLoading: false, error: message });
    }
  },

  fetchEvents: async () => {
    set({ isLoading: true, error: null });
    try {
      const events = await get<XPEvent[]>('/xp', { limit: 20, offset: 0 });
      set({ events, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch XP events';
      set({ isLoading: false, error: message });
    }
  },

  fetchTimeline: async (days) => {
    try {
      const timeline = await get<{ date: string; xp: number }[]>(
        '/xp/stats/timeline',
        { range: `${days}d` },
      );
      return timeline;
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch XP timeline';
      set({ error: message });
      return [];
    }
  },
}));
