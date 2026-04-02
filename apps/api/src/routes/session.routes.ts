import { Router } from 'express';
import { SessionController } from '../controllers/session.controller';

export const sessionRoutes = Router();
const controller = new SessionController();

// TODO: Add authMiddleware to all routes
sessionRoutes.post('/', controller.start);
sessionRoutes.patch('/:sessionId', controller.complete);
sessionRoutes.get('/', controller.list);
