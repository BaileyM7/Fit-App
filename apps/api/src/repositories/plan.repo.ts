import type { WorkoutPlan, PlanStatus, MuscleRegion } from '@gerk/shared';

export interface InsertPlanParams {
  userId: string;
  scanId: string | null;
  title: string;
  focusAreas: MuscleRegion[];
}

export interface InsertPlanExerciseParams {
  planId: string;
  exerciseId: string;
  orderIndex: number;
  sets: number;
  reps: number;
  restSeconds: number;
  notes: string | null;
}

export class PlanRepository {
  async insert(_params: InsertPlanParams): Promise<WorkoutPlan> {
    // TODO: INSERT INTO workout_plans (...) RETURNING *
    throw new Error('Not implemented');
  }

  async insertExercises(_exercises: InsertPlanExerciseParams[]): Promise<void> {
    // TODO: Batch INSERT INTO workout_plan_exercises
    throw new Error('Not implemented');
  }

  async findById(_planId: string): Promise<WorkoutPlan | null> {
    // TODO: SELECT plan + JOIN exercises
    throw new Error('Not implemented');
  }

  async findByUser(_userId: string, _status?: PlanStatus): Promise<WorkoutPlan[]> {
    // TODO: SELECT plans for user, optionally filtered
    throw new Error('Not implemented');
  }

  async updateStatus(_planId: string, _status: PlanStatus): Promise<WorkoutPlan> {
    // TODO: UPDATE workout_plans SET status = $1 WHERE id = $2
    throw new Error('Not implemented');
  }

  async remove(_planId: string): Promise<void> {
    // TODO: DELETE FROM workout_plans WHERE id = $1
    throw new Error('Not implemented');
  }
}
