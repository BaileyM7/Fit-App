import type { XPEvent, XPEventType, UserStats } from '@gerk/shared';

export class XPService {
  async award(
    _userId: string,
    _eventType: XPEventType,
    _amount: number,
    _sessionId?: string,
  ): Promise<XPEvent> {
    // TODO: 1. Insert xp_event row
    // TODO: 2. Update user_stats (total_xp, level, streak)
    // TODO: 3. Check if level changed → insert 'level_up' event
    // TODO: 4. Return the XP event
    throw new Error('Not implemented');
  }

  async getStats(_userId: string): Promise<UserStats> {
    // TODO: Read from user_stats table
    throw new Error('Not implemented');
  }

  async listEvents(
    _userId: string,
    _limit: number,
    _offset: number,
  ): Promise<{ events: XPEvent[]; total: number }> {
    // TODO: Paginated XP event history
    throw new Error('Not implemented');
  }

  async getTimeline(
    _userId: string,
    _days: number,
  ): Promise<{ date: string; xp: number }[]> {
    // TODO: Daily XP aggregates for chart data
    throw new Error('Not implemented');
  }
}
