import type { MuscleRegion } from './scan';

export type PlanStatus = 'active' | 'completed' | 'archived';

export type ExerciseDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Exercise {
  id: string;
  name: string;
  muscleGroups: MuscleRegion[];
  equipment: string | null;
  difficulty: ExerciseDifficulty;
  instructions: string | null;
  demoUrl: string | null;
}

export interface PlanExercise {
  id: string;
  exerciseId: string;
  name: string;
  orderIndex: number;
  sets: number;
  reps: number;
  restSeconds: number;
  notes: string | null;
}

export interface WorkoutPlan {
  id: string;
  userId: string;
  scanId: string | null;
  title: string;
  focusAreas: MuscleRegion[];
  status: PlanStatus;
  exercises: PlanExercise[];
  createdAt: string;
}

export interface WorkoutSession {
  id: string;
  userId: string;
  planId: string;
  startedAt: string;
  completedAt: string | null;
  verified: boolean;
  deviceData: Record<string, unknown> | null;
}
