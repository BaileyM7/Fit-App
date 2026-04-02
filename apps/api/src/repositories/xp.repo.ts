import type { XPEvent, XPEventType } from '@gerk/shared';

export interface InsertXPEventParams {
  userId: string;
  sessionId: string | null;
  eventType: XPEventType;
  amount: number;
  metadata?: Record<string, unknown>;
}

export class XPRepository {
  async insert(_params: InsertXPEventParams): Promise<XPEvent> {
    // TODO: INSERT INTO xp_events (...) RETURNING *
    throw new Error('Not implemented');
  }

  async findByUser(
    _userId: string,
    _limit: number,
    _offset: number,
  ): Promise<{ rows: XPEvent[]; total: number }> {
    // TODO: SELECT + COUNT with pagination
    throw new Error('Not implemented');
  }

  async sumByUser(_userId: string): Promise<number> {
    // TODO: SELECT COALESCE(SUM(amount), 0) FROM xp_events WHERE user_id = $1
    throw new Error('Not implemented');
  }

  async dailyAggregates(
    _userId: string,
    _days: number,
  ): Promise<{ date: string; xp: number }[]> {
    // TODO: SELECT DATE(created_at), SUM(amount) GROUP BY date
    throw new Error('Not implemented');
  }
}
