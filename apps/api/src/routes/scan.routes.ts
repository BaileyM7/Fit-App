import { Router } from 'express';
import { ScanController } from '../controllers/scan.controller';

export const scanRoutes = Router();
const controller = new ScanController();

// TODO: Add authMiddleware to all routes
// TODO: Add createScanRateLimit() to POST route
// TODO: Add validate(createScanSchema) to POST route

scanRoutes.post('/', controller.create);
scanRoutes.get('/', controller.list);
scanRoutes.get('/:scanId', controller.getById);
