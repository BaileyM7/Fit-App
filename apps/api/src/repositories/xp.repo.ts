import { pool } from '../config/database';
import type { XPEvent, XPEventType } from '@gerk/shared';

export interface InsertXPEventParams {
  userId: string;
  sessionId: string | null;
  eventType: XPEventType;
  amount: number;
  metadata?: Record<string, unknown>;
}

function mapRow(row: Record<string, unknown>): XPEvent {
  return {
    id: row.id as string,
    userId: row.user_id as string,
    sessionId: (row.session_id as string) ?? null,
    eventType: row.event_type as XPEventType,
    amount: row.amount as number,
    verified: row.verified as boolean,
    metadata: (row.metadata as Record<string, unknown>) ?? null,
    createdAt: (row.created_at as Date).toISOString(),
  };
}

export class XPRepository {
  async insert(params: InsertXPEventParams): Promise<XPEvent> {
    const { rows } = await pool.query(
      `INSERT INTO xp_events (user_id, session_id, event_type, amount, metadata)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [
        params.userId,
        params.sessionId,
        params.eventType,
        params.amount,
        params.metadata ? JSON.stringify(params.metadata) : null,
      ],
    );
    return mapRow(rows[0]);
  }

  async findByUser(
    userId: string,
    limit: number,
    offset: number,
  ): Promise<{ rows: XPEvent[]; total: number }> {
    const [dataResult, countResult] = await Promise.all([
      pool.query(
        `SELECT * FROM xp_events WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
        [userId, limit, offset],
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total FROM xp_events WHERE user_id = $1`,
        [userId],
      ),
    ]);
    return {
      rows: dataResult.rows.map(mapRow),
      total: countResult.rows[0].total,
    };
  }

  async sumByUser(userId: string): Promise<number> {
    const { rows } = await pool.query(
      `SELECT COALESCE(SUM(amount), 0)::int AS total FROM xp_events WHERE user_id = $1`,
      [userId],
    );
    return rows[0].total;
  }

  async dailyAggregates(
    userId: string,
    days: number,
  ): Promise<{ date: string; xp: number }[]> {
    const { rows } = await pool.query(
      `SELECT DATE(created_at) AS date, SUM(amount)::int AS xp
       FROM xp_events
       WHERE user_id = $1 AND created_at >= NOW() - ($2 || ' days')::interval
       GROUP BY DATE(created_at)
       ORDER BY date DESC`,
      [userId, days],
    );
    return rows.map((row: Record<string, unknown>) => ({
      date: (row.date as Date).toISOString().split('T')[0],
      xp: row.xp as number,
    }));
  }
}
