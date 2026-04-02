import type { Request, Response, NextFunction } from 'express';

export class PlanController {
  generate = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Extract scanId from req.body
    // TODO: Call PlanService.generate(userId, scanId)
    // TODO: Return generated WorkoutPlan
    throw new Error('Not implemented');
  };

  list = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get user's plans filtered by status
    // TODO: Return PaginatedResponse<WorkoutPlan>
    throw new Error('Not implemented');
  };

  getById = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get plan with exercises, verify ownership
    // TODO: Return ApiResponse<WorkoutPlan>
    throw new Error('Not implemented');
  };

  update = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Update plan status (active/completed/archived)
    throw new Error('Not implemented');
  };

  remove = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Soft delete or archive plan
    throw new Error('Not implemented');
  };
}
