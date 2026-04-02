import { Router } from 'express';
import { PlanController } from '../controllers/plan.controller';

export const planRoutes = Router();
const controller = new PlanController();

// TODO: Add authMiddleware to all routes
planRoutes.post('/generate', controller.generate);
planRoutes.get('/', controller.list);
planRoutes.get('/:planId', controller.getById);
planRoutes.patch('/:planId', controller.update);
planRoutes.delete('/:planId', controller.remove);
