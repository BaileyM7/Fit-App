import { Router } from 'express';
import { ProgressController } from '../controllers/progress.controller';

export const progressRoutes = Router();
const controller = new ProgressController();

// TODO: Add authMiddleware
progressRoutes.get('/summary', controller.getSummary);
progressRoutes.get('/scans', controller.getScanHistory);
