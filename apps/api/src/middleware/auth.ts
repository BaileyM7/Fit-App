import type { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
  };
}

export function authMiddleware(
  _req: Request,
  _res: Response,
  _next: NextFunction,
): void {
  // TODO: Extract Bearer token from Authorization header
  // TODO: Call supabase.auth.getUser(token) to verify JWT
  // TODO: Attach user { id, email } to req.user
  // TODO: Call next() on success, next(UnauthorizedError) on failure
  throw new Error('Not implemented');
}
