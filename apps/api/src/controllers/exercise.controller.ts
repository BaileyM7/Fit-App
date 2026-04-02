import type { Request, Response, NextFunction } from 'express';

export class ExerciseController {
  list = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get exercises filtered by muscle_group, difficulty, equipment
    // TODO: Return PaginatedResponse<Exercise>
    throw new Error('Not implemented');
  };

  getById = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get single exercise by ID
    // TODO: Return ApiResponse<Exercise>
    throw new Error('Not implemented');
  };
}
