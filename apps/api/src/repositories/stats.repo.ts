import { pool } from '../config/database';
import type { UserStats } from '@gerk/shared';

export interface UpsertStatsParams {
  userId: string;
  totalXp: number;
  level: number;
  currentStreak: number;
  longestStreak: number;
  lastWorkoutAt: string | null;
}

function mapRow(row: Record<string, unknown>): UserStats {
  return {
    userId: row.user_id as string,
    totalXp: row.total_xp as number,
    level: row.level as number,
    currentStreak: row.current_streak as number,
    longestStreak: row.longest_streak as number,
    lastWorkoutAt: row.last_workout_at ? (row.last_workout_at as Date).toISOString() : null,
    updatedAt: (row.updated_at as Date).toISOString(),
  };
}

export class StatsRepository {
  async upsert(params: UpsertStatsParams): Promise<UserStats> {
    const { rows } = await pool.query(
      `INSERT INTO user_stats (user_id, total_xp, level, current_streak, longest_streak, last_workout_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())
       ON CONFLICT (user_id) DO UPDATE SET
         total_xp = $2,
         level = $3,
         current_streak = $4,
         longest_streak = $5,
         last_workout_at = $6,
         updated_at = NOW()
       RETURNING *`,
      [
        params.userId,
        params.totalXp,
        params.level,
        params.currentStreak,
        params.longestStreak,
        params.lastWorkoutAt,
      ],
    );
    return mapRow(rows[0]);
  }

  async findByUser(userId: string): Promise<UserStats | null> {
    const { rows } = await pool.query(
      `SELECT * FROM user_stats WHERE user_id = $1`,
      [userId],
    );
    return rows.length ? mapRow(rows[0]) : null;
  }
}
