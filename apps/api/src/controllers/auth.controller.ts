import type { Request, Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth';
import type { ApiResponse } from '@gerk/shared';
import { supabase } from '../config/supabase';
import { ValidationError, AppError } from '../utils/errors';

export class AuthController {
  signup = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password, displayName } = req.body;

      if (!email || !password) {
        throw new ValidationError({ email: 'Email and password are required' });
      }

      // Create auth user in Supabase
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
      });

      if (authError) {
        throw new AppError(400, 'SIGNUP_FAILED', authError.message);
      }

      if (!authData.user) {
        throw new AppError(500, 'SIGNUP_FAILED', 'User creation failed');
      }

      // Create profile row via Supabase (using the service role client)
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({
          id: authData.user.id,
          email: authData.user.email,
          display_name: displayName ?? null,
        });

      if (profileError) {
        console.error('[AuthController] Profile creation failed:', profileError);
      }

      const response: ApiResponse<{
        user: { id: string; email: string; displayName: string | null };
        session: typeof authData.session;
      }> = {
        success: true,
        data: {
          user: {
            id: authData.user.id,
            email: authData.user.email ?? email,
            displayName: displayName ?? null,
          },
          session: authData.session,
        },
      };

      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        throw new ValidationError({ email: 'Email and password are required' });
      }

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw new AppError(401, 'LOGIN_FAILED', error.message);
      }

      const response: ApiResponse<{
        user: { id: string; email: string };
        session: typeof data.session;
      }> = {
        success: true,
        data: {
          user: {
            id: data.user.id,
            email: data.user.email ?? email,
          },
          session: data.session,
        },
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  logout = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw new AppError(500, 'LOGOUT_FAILED', error.message);
      }

      const response: ApiResponse<{ message: string }> = {
        success: true,
        data: { message: 'Logged out successfully' },
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const { id, email } = authReq.user;

      const response: ApiResponse<{ id: string; email: string }> = {
        success: true,
        data: { id, email },
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };
}
