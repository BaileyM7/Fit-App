import { pool } from '../config/database';
import type { WorkoutSession } from '@gerk/shared';

function mapRow(row: Record<string, unknown>): WorkoutSession {
  return {
    id: row.id as string,
    userId: row.user_id as string,
    planId: row.plan_id as string,
    startedAt: (row.started_at as Date).toISOString(),
    completedAt: row.completed_at ? (row.completed_at as Date).toISOString() : null,
    verified: row.verified as boolean,
    deviceData: (row.device_data as Record<string, unknown>) ?? null,
  };
}

export class SessionRepository {
  async insert(userId: string, planId: string): Promise<WorkoutSession> {
    const { rows } = await pool.query(
      `INSERT INTO workout_sessions (user_id, plan_id)
       VALUES ($1, $2)
       RETURNING *`,
      [userId, planId],
    );
    return mapRow(rows[0]);
  }

  async complete(sessionId: string, completedAt: string): Promise<WorkoutSession> {
    const { rows } = await pool.query(
      `UPDATE workout_sessions SET completed_at = $1 WHERE id = $2 RETURNING *`,
      [completedAt, sessionId],
    );
    return mapRow(rows[0]);
  }

  async findById(sessionId: string): Promise<WorkoutSession | null> {
    const { rows } = await pool.query(
      `SELECT * FROM workout_sessions WHERE id = $1`,
      [sessionId],
    );
    return rows.length ? mapRow(rows[0]) : null;
  }

  async findByUser(
    userId: string,
    limit: number,
    offset: number,
  ): Promise<{ rows: WorkoutSession[]; total: number }> {
    const [dataResult, countResult] = await Promise.all([
      pool.query(
        `SELECT * FROM workout_sessions WHERE user_id = $1 ORDER BY started_at DESC LIMIT $2 OFFSET $3`,
        [userId, limit, offset],
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total FROM workout_sessions WHERE user_id = $1`,
        [userId],
      ),
    ]);
    return {
      rows: dataResult.rows.map(mapRow),
      total: countResult.rows[0].total,
    };
  }

  async getLastWorkoutDate(userId: string): Promise<string | null> {
    const { rows } = await pool.query(
      `SELECT MAX(completed_at) AS last_workout FROM workout_sessions WHERE user_id = $1`,
      [userId],
    );
    const val = rows[0]?.last_workout;
    return val ? (val as Date).toISOString() : null;
  }
}
