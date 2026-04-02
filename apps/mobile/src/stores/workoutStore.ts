import { create } from 'zustand';
import type { WorkoutPlan, WorkoutSession } from '@gerk/shared';
import { get, post, patch } from '../services/api';

interface WorkoutState {
  activePlan: WorkoutPlan | null;
  plans: WorkoutPlan[];
  currentSession: WorkoutSession | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  generatePlan: (scanId: string) => Promise<void>;
  fetchPlans: () => Promise<void>;
  startSession: (planId: string) => Promise<void>;
  completeSession: (sessionId: string) => Promise<void>;
}

export const useWorkoutStore = create<WorkoutState>((set) => ({
  activePlan: null,
  plans: [],
  currentSession: null,
  isLoading: false,
  error: null,

  generatePlan: async (scanId) => {
    set({ isLoading: true, error: null });
    try {
      const plan = await post<WorkoutPlan>('/plans/generate', { scanId });
      set({ activePlan: plan, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate plan';
      set({ isLoading: false, error: message });
      throw err;
    }
  },

  fetchPlans: async () => {
    set({ isLoading: true, error: null });
    try {
      const plans = await get<WorkoutPlan[]>('/plans');
      const activePlan = plans.find((p) => p.status === 'active') ?? null;
      set({ plans, activePlan, isLoading: false });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to fetch plans';
      set({ isLoading: false, error: message });
    }
  },

  startSession: async (planId) => {
    set({ error: null });
    try {
      const session = await post<WorkoutSession>('/sessions', { planId });
      set({ currentSession: session });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to start session';
      set({ error: message });
      throw err;
    }
  },

  completeSession: async (sessionId) => {
    set({ error: null });
    try {
      await patch<WorkoutSession>(`/sessions/${sessionId}`, {
        completedAt: new Date().toISOString(),
      });
      set({ currentSession: null });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Failed to complete session';
      set({ error: message });
      throw err;
    }
  },
}));
