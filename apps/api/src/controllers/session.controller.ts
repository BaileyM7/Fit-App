import type { Request, Response, NextFunction } from 'express';

export class SessionController {
  start = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Extract planId from req.body
    // TODO: Create new workout session
    // TODO: Return WorkoutSession with startedAt
    throw new Error('Not implemented');
  };

  complete = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Mark session as completed with completedAt
    // TODO: Trigger XP award via XPService
    // TODO: Return updated WorkoutSession
    throw new Error('Not implemented');
  };

  list = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get user's session history (paginated)
    throw new Error('Not implemented');
  };
}
