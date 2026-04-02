import type { Request, Response, NextFunction } from 'express';
import type { ZodSchema } from 'zod';
import { ValidationError } from '../utils/errors';

export interface ValidatedRequest extends Request {
  validated: Record<string, unknown>;
}

export function validate(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    if (!result.success) {
      next(new ValidationError(result.error.flatten()));
      return;
    }

    // Attach validated data to req for type-safe access in controllers
    (req as ValidatedRequest).validated = result.data;
    next();
  };
}
