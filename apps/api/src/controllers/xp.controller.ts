import type { Request, Response, NextFunction } from 'express';

export class XPController {
  listEvents = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get user's XP event history (paginated)
    // TODO: Return PaginatedResponse<XPEvent>
    throw new Error('Not implemented');
  };

  getStats = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get user's current stats (total XP, level, streak)
    // TODO: Return ApiResponse<UserStats>
    throw new Error('Not implemented');
  };

  getTimeline = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get daily XP aggregates for chart (query param: range=30d)
    // TODO: Return ApiResponse<{ date: string; xp: number }[]>
    throw new Error('Not implemented');
  };
}
