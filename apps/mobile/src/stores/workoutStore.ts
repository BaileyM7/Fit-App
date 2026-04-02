import { create } from 'zustand';
import type { WorkoutPlan, WorkoutSession } from '@gerk/shared';

interface WorkoutState {
  activePlan: WorkoutPlan | null;
  plans: WorkoutPlan[];
  currentSession: WorkoutSession | null;
  isLoading: boolean;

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

  generatePlan: async (_scanId) => {
    // TODO: POST /api/v1/plans/generate → set activePlan
    set({ isLoading: true });
    throw new Error('Not implemented');
  },

  fetchPlans: async () => {
    // TODO: GET /api/v1/plans → set plans, find active
    set({ isLoading: true });
    throw new Error('Not implemented');
  },

  startSession: async (_planId) => {
    // TODO: POST /api/v1/sessions → set currentSession
    throw new Error('Not implemented');
  },

  completeSession: async (_sessionId) => {
    // TODO: PATCH /api/v1/sessions/:id → clear currentSession, trigger XP refresh
    throw new Error('Not implemented');
  },
}));
