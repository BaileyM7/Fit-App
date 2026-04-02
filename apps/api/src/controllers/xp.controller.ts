import type { Request, Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth';
import type { ApiResponse, PaginatedResponse, XPEvent, UserStats } from '@gerk/shared';
import { XPService } from '../services/xp.service';

export class XPController {
  private xpService = new XPService();

  listEvents = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);
      const offset = Math.max(Number(req.query.offset) || 0, 0);

      const { events, total } = await this.xpService.listEvents(userId, limit, offset);

      const response: PaginatedResponse<XPEvent> = {
        success: true,
        data: events,
        total,
        page: Math.floor(offset / limit) + 1,
        limit,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  getStats = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const stats = await this.xpService.getStats(userId);

      const response: ApiResponse<UserStats> = {
        success: true,
        data: stats,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  getTimeline = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      // Parse range query param (e.g., "30d", "7d", "90d")
      const rangeParam = (req.query.range as string) ?? '30d';
      const daysMatch = rangeParam.match(/^(\d+)d$/);
      const days = daysMatch ? Math.min(Math.max(parseInt(daysMatch[1], 10), 1), 365) : 30;

      const timeline = await this.xpService.getTimeline(userId, days);

      const response: ApiResponse<{ date: string; xp: number }[]> = {
        success: true,
        data: timeline,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };
}
