import { z } from 'zod';

export const generatePlanSchema = z.object({
  scanId: z.string().uuid(),
});

export const planIdParamSchema = z.object({
  planId: z.string().uuid(),
});

export const updatePlanSchema = z.object({
  status: z.enum(['active', 'completed', 'archived']),
});

export const startSessionSchema = z.object({
  planId: z.string().uuid(),
});

export const completeSessionSchema = z.object({
  completedAt: z.string().datetime(),
});

export type GeneratePlanInput = z.infer<typeof generatePlanSchema>;
export type PlanIdParam = z.infer<typeof planIdParamSchema>;
export type UpdatePlanInput = z.infer<typeof updatePlanSchema>;
export type StartSessionInput = z.infer<typeof startSessionSchema>;
export type CompleteSessionInput = z.infer<typeof completeSessionSchema>;
