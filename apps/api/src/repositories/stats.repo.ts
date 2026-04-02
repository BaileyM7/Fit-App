import type { UserStats } from '@gerk/shared';

export interface UpsertStatsParams {
  userId: string;
  totalXp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  lastWorkoutAt: string | null;
}

export class StatsRepository {
  async upsert(_params: UpsertStatsParams): Promise<UserStats> {
    // TODO: INSERT INTO user_stats (...) ON CONFLICT (user_id) DO UPDATE SET ...
    throw new Error('Not implemented');
  }

  async findByUser(_userId: string): Promise<UserStats | null> {
    // TODO: SELECT * FROM user_stats WHERE user_id = $1
    throw new Error('Not implemented');
  }
}
