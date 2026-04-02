import type { Request, Response, NextFunction } from 'express';

export class AuthController {
  signup = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Extract { email, password, displayName } from req.body
    // TODO: Call supabase.auth.signUp()
    // TODO: Create profile row in DB
    // TODO: Return user + session tokens
    throw new Error('Not implemented');
  };

  login = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Extract { email, password } from req.body
    // TODO: Call supabase.auth.signInWithPassword()
    // TODO: Return user + session tokens
    throw new Error('Not implemented');
  };

  logout = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Call supabase.auth.signOut()
    // TODO: Return success
    throw new Error('Not implemented');
  };

  me = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Return authenticated user's profile from req.user
    throw new Error('Not implemented');
  };
}
