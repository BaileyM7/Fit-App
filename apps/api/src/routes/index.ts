import { Router } from 'express';
import { authRoutes } from './auth.routes';
import { scanRoutes } from './scan.routes';
import { planRoutes } from './plan.routes';
import { sessionRoutes } from './session.routes';
import { exerciseRoutes } from './exercise.routes';
import { xpRoutes } from './xp.routes';
import { progressRoutes } from './progress.routes';

export const routes = Router();

routes.use('/auth', authRoutes);
routes.use('/scans', scanRoutes);
routes.use('/plans', planRoutes);
routes.use('/sessions', sessionRoutes);
routes.use('/exercises', exerciseRoutes);
routes.use('/xp', xpRoutes);
routes.use('/progress', progressRoutes);
