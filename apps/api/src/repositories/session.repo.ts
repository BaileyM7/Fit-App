import type { WorkoutSession } from '@gerk/shared';

export class SessionRepository {
  async insert(_userId: string, _planId: string): Promise<WorkoutSession> {
    // TODO: INSERT INTO workout_sessions (...) RETURNING *
    throw new Error('Not implemented');
  }

  async complete(_sessionId: string, _completedAt: string): Promise<WorkoutSession> {
    // TODO: UPDATE workout_sessions SET completed_at = $1 WHERE id = $2
    throw new Error('Not implemented');
  }

  async findById(_sessionId: string): Promise<WorkoutSession | null> {
    // TODO: SELECT * FROM workout_sessions WHERE id = $1
    throw new Error('Not implemented');
  }

  async findByUser(
    _userId: string,
    _limit: number,
    _offset: number,
  ): Promise<{ rows: WorkoutSession[]; total: number }> {
    // TODO: SELECT + COUNT with pagination
    throw new Error('Not implemented');
  }

  async getLastWorkoutDate(_userId: string): Promise<string | null> {
    // TODO: SELECT MAX(completed_at) FROM workout_sessions WHERE user_id = $1
    throw new Error('Not implemented');
  }
}
