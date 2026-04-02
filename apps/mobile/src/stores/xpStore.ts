import { create } from 'zustand';
import type { XPEvent, UserStats } from '@gerk/shared';

interface XPState {
  stats: UserStats | null;
  events: XPEvent[];
  isLoading: boolean;

  // Actions
  fetchStats: () => Promise<void>;
  fetchEvents: () => Promise<void>;
  fetchTimeline: (days: number) => Promise<{ date: string; xp: number }[]>;
}

export const useXPStore = create<XPState>((set) => ({
  stats: null,
  events: [],
  isLoading: false,

  fetchStats: async () => {
    // TODO: GET /api/v1/xp/stats → set stats
    set({ isLoading: true });
    throw new Error('Not implemented');
  },

  fetchEvents: async () => {
    // TODO: GET /api/v1/xp → set events
    set({ isLoading: true });
    throw new Error('Not implemented');
  },

  fetchTimeline: async (_days) => {
    // TODO: GET /api/v1/xp/stats/timeline?range=Xd
    throw new Error('Not implemented');
  },
}));
