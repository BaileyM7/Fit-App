import type { Request, Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth';
import type { ApiResponse, PaginatedResponse, WorkoutSession } from '@gerk/shared';
import { startSessionSchema, completeSessionSchema } from '@gerk/shared';
import { XP_AWARDS } from '@gerk/shared';
import { SessionRepository } from '../repositories/session.repo';
import { XPService } from '../services/xp.service';
import { ValidationError, NotFoundError, ForbiddenError } from '../utils/errors';

export class SessionController {
  private sessionRepo = new SessionRepository();
  private xpService = new XPService();

  start = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const parseResult = startSessionSchema.safeParse(req.body);
      if (!parseResult.success) {
        throw new ValidationError(parseResult.error.flatten());
      }
      const { planId } = parseResult.data;

      const session = await this.sessionRepo.insert(userId, planId);

      const response: ApiResponse<WorkoutSession> = {
        success: true,
        data: session,
      };

      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  };

  complete = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;
      const sessionId = req.params.sessionId;

      if (!sessionId) {
        throw new ValidationError({ sessionId: 'Session ID is required' });
      }

      // Validate body
      const parseResult = completeSessionSchema.safeParse(req.body);
      if (!parseResult.success) {
        throw new ValidationError(parseResult.error.flatten());
      }
      const { completedAt } = parseResult.data;

      // Verify ownership
      const existing = await this.sessionRepo.findById(sessionId);
      if (!existing) {
        throw new NotFoundError('Session', sessionId);
      }
      if (existing.userId !== userId) {
        throw new ForbiddenError('You do not have access to this session');
      }

      // Complete the session
      const session = await this.sessionRepo.complete(sessionId, completedAt);

      // Award XP for completed workout
      await this.xpService.award(
        userId,
        'workout_completed',
        XP_AWARDS.WORKOUT_COMPLETED,
        sessionId,
      );

      const response: ApiResponse<WorkoutSession> = {
        success: true,
        data: session,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);
      const offset = Math.max(Number(req.query.offset) || 0, 0);

      const { rows, total } = await this.sessionRepo.findByUser(userId, limit, offset);

      const response: PaginatedResponse<WorkoutSession> = {
        success: true,
        data: rows,
        total,
        page: Math.floor(offset / limit) + 1,
        limit,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };
}
