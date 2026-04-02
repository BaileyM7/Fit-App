import type { WorkoutPlan, PlanStatus } from '@gerk/shared';

export class PlanService {
  async generate(_userId: string, _scanId: string): Promise<WorkoutPlan> {
    // TODO: 1. Fetch scan results (focus areas)
    // TODO: 2. Query exercise catalog by muscle groups matching focus areas
    // TODO: 3. Select 3-5 exercises (MVP: deterministic, Phase 2: AI-assisted)
    // TODO: 4. Assign sets/reps/rest based on user level
    // TODO: 5. Insert workout_plan + workout_plan_exercises
    // TODO: 6. Return complete plan with exercises
    throw new Error('Not implemented');
  }

  async getById(_planId: string, _userId: string): Promise<WorkoutPlan> {
    // TODO: Fetch plan with exercises, verify ownership
    throw new Error('Not implemented');
  }

  async list(
    _userId: string,
    _status?: PlanStatus,
  ): Promise<WorkoutPlan[]> {
    // TODO: List user's plans, optionally filtered by status
    throw new Error('Not implemented');
  }

  async updateStatus(
    _planId: string,
    _userId: string,
    _status: PlanStatus,
  ): Promise<WorkoutPlan> {
    // TODO: Update plan status, verify ownership
    throw new Error('Not implemented');
  }

  async remove(_planId: string, _userId: string): Promise<void> {
    // TODO: Archive or delete plan
    throw new Error('Not implemented');
  }
}
