import { Router } from 'express';
import { XPController } from '../controllers/xp.controller';

export const xpRoutes = Router();
const controller = new XPController();

// TODO: Add authMiddleware
xpRoutes.get('/', controller.listEvents);
xpRoutes.get('/stats', controller.getStats);
xpRoutes.get('/stats/timeline', controller.getTimeline);
