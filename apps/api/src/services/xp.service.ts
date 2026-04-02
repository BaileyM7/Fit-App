import type { XPEvent, XPEventType, UserStats } from '@gerk/shared';
import { XPRepository } from '../repositories/xp.repo';
import { StatsService } from './stats.service';
import { NotFoundError } from '../utils/errors';

export class XPService {
  private xpRepo = new XPRepository();
  private statsService = new StatsService();

  async award(
    userId: string,
    eventType: XPEventType,
    amount: number,
    sessionId?: string,
  ): Promise<XPEvent> {
    // 1. Get level before awarding XP
    let oldLevel = 1;
    try {
      const statsBefore = await this.statsService.getStats(userId);
      oldLevel = statsBefore.level;
    } catch {
      // No stats yet — user is level 1
    }

    // 2. Insert XP event
    const event = await this.xpRepo.insert({
      userId,
      sessionId: sessionId ?? null,
      eventType,
      amount,
    });

    // 3. Recalculate stats (total XP, level, streak)
    const statsAfter = await this.statsService.recalculate(userId);

    // 4. Check if level changed — insert 'level_up' event
    if (statsAfter.level > oldLevel && eventType !== 'level_up') {
      await this.xpRepo.insert({
        userId,
        sessionId: null,
        eventType: 'level_up',
        amount: 0,
        metadata: { oldLevel, newLevel: statsAfter.level },
      });
    }

    return event;
  }

  async getStats(userId: string): Promise<UserStats> {
    try {
      return await this.statsService.getStats(userId);
    } catch (err) {
      if (err instanceof NotFoundError) {
        // Create default stats for new user
        return this.statsService.recalculate(userId);
      }
      throw err;
    }
  }

  async listEvents(
    userId: string,
    limit: number,
    offset: number,
  ): Promise<{ events: XPEvent[]; total: number }> {
    const { rows, total } = await this.xpRepo.findByUser(userId, limit, offset);
    return { events: rows, total };
  }

  async getTimeline(
    userId: string,
    days: number,
  ): Promise<{ date: string; xp: number }[]> {
    return this.xpRepo.dailyAggregates(userId, days);
  }
}
