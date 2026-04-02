import type { UserStats } from '@gerk/shared';
import { XP_LEVELS } from '@gerk/shared';
import { XPRepository } from '../repositories/xp.repo';
import { StatsRepository } from '../repositories/stats.repo';
import { SessionRepository } from '../repositories/session.repo';
import { NotFoundError } from '../utils/errors';

export class StatsService {
  private xpRepo = new XPRepository();
  private statsRepo = new StatsRepository();
  private sessionRepo = new SessionRepository();

  async recalculate(userId: string): Promise<UserStats> {
    // 1. Sum XP from xp_events
    const totalXp = await this.xpRepo.sumByUser(userId);

    // 2. Calculate level from thresholds
    const level = this.calculateLevel(totalXp);

    // 3. Calculate streak from session dates
    const currentStreak = await this.calculateStreak(userId);

    // 4. Get existing stats for longest streak comparison
    const existing = await this.statsRepo.findByUser(userId);
    const longestStreak = Math.max(currentStreak, existing?.longestStreak ?? 0);

    // 5. Get last workout date
    const lastWorkoutAt = await this.sessionRepo.getLastWorkoutDate(userId);

    // 6. Upsert user_stats
    return this.statsRepo.upsert({
      userId,
      totalXp,
      level,
      currentStreak,
      longestStreak,
      lastWorkoutAt,
    });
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

  async calculateStreak(userId: string): Promise<number> {
    // Get recent sessions to count consecutive days with completed workouts
    // Fetch enough history to cover a reasonable streak
    const { rows: sessions } = await this.sessionRepo.findByUser(userId, 365, 0);

    // Filter to only completed sessions and extract unique dates
    const completedDates = new Set<string>();
    for (const session of sessions) {
      if (session.completedAt) {
        const date = session.completedAt.split('T')[0];
        completedDates.add(date);
      }
    }

    if (completedDates.size === 0) {
      return 0;
    }

    // Sort dates descending
    const sortedDates = Array.from(completedDates).sort().reverse();

    // Check if today or yesterday has a workout (streak must be current)
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];

    if (sortedDates[0] !== todayStr && sortedDates[0] !== yesterdayStr) {
      return 0; // Streak is broken
    }

    // Count consecutive days from the most recent date
    let streak = 1;
    for (let i = 1; i < sortedDates.length; i++) {
      const current = new Date(sortedDates[i - 1]);
      const previous = new Date(sortedDates[i]);
      const diffMs = current.getTime() - previous.getTime();
      const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        streak++;
      } else {
        break;
      }
    }

    return streak;
  }

  async getStats(userId: string): Promise<UserStats> {
    const stats = await this.statsRepo.findByUser(userId);
    if (!stats) {
      throw new NotFoundError('UserStats', userId);
    }
    return stats;
  }
}
