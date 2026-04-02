import type { Request, Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth';
import type { ApiResponse, WorkoutPlan } from '@gerk/shared';
import { generatePlanSchema, planIdParamSchema, updatePlanSchema } from '@gerk/shared';
import { PlanService } from '../services/plan.service';
import { ValidationError } from '../utils/errors';

export class PlanController {
  private planService = new PlanService();

  generate = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const parseResult = generatePlanSchema.safeParse(req.body);
      if (!parseResult.success) {
        throw new ValidationError(parseResult.error.flatten());
      }
      const { scanId } = parseResult.data;

      const plan = await this.planService.generate(userId, scanId);

      const response: ApiResponse<WorkoutPlan> = {
        success: true,
        data: plan,
      };

      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  };

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const status = req.query.status as string | undefined;
      const validStatuses = ['active', 'completed', 'archived'];
      const planStatus = status && validStatuses.includes(status)
        ? (status as 'active' | 'completed' | 'archived')
        : undefined;

      const plans = await this.planService.list(userId, planStatus);

      const response: ApiResponse<WorkoutPlan[]> = {
        success: true,
        data: plans,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const parseResult = planIdParamSchema.safeParse(req.params);
      if (!parseResult.success) {
        throw new ValidationError(parseResult.error.flatten());
      }
      const { planId } = parseResult.data;

      const plan = await this.planService.getById(planId, userId);

      const response: ApiResponse<WorkoutPlan> = {
        success: true,
        data: plan,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const paramResult = planIdParamSchema.safeParse(req.params);
      if (!paramResult.success) {
        throw new ValidationError(paramResult.error.flatten());
      }
      const { planId } = paramResult.data;

      const bodyResult = updatePlanSchema.safeParse(req.body);
      if (!bodyResult.success) {
        throw new ValidationError(bodyResult.error.flatten());
      }
      const { status } = bodyResult.data;

      const plan = await this.planService.updateStatus(planId, userId, status);

      const response: ApiResponse<WorkoutPlan> = {
        success: true,
        data: plan,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const parseResult = planIdParamSchema.safeParse(req.params);
      if (!parseResult.success) {
        throw new ValidationError(parseResult.error.flatten());
      }
      const { planId } = parseResult.data;

      await this.planService.remove(planId, userId);

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}
