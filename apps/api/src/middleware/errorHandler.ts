import type { Request, Response, NextFunction } from 'express';
import type { ApiErrorResponse } from '@gerk/shared';
import { AppError } from '../utils/errors';

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response<ApiErrorResponse>,
  _next: NextFunction,
): void {
  // TODO: Log the error (full stack in dev, structured in prod)
  // TODO: Map AppError instances to their status code and error code
  // TODO: Map unexpected errors to 500 INTERNAL_ERROR (never leak stack traces in prod)

  if (err instanceof AppError) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details,
      },
    });
    return;
  }

  res.status(500).json({
    error: {
      code: 'INTERNAL_ERROR',
      message: 'An unexpected error occurred',
    },
  });
}
