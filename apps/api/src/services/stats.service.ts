import type { UserStats } from '@gerk/shared';
import { XP_LEVELS } from '@gerk/shared';

export class StatsService {
  async recalculate(_userId: string): Promise<UserStats> {
    // TODO: 1. Sum xp_events for user → new total_xp
    // TODO: 2. Calculate level from XP_LEVELS thresholds
    // TODO: 3. Calculate current streak from workout_sessions
    // TODO: 4. Upsert user_stats row
    throw new Error('Not implemented');
  }

  calculateLevel(totalXp: number): number {
    // Find the highest level threshold the user has reached
    let level = 1;
    for (const threshold of XP_LEVELS) {
      if (totalXp >= threshold.minXp) {
        level = threshold.level;
      }
    }
    return level;
  }
}
