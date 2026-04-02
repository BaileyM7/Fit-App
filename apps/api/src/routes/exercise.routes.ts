import { Router } from 'express';
import { ExerciseController } from '../controllers/exercise.controller';

export const exerciseRoutes = Router();
const controller = new ExerciseController();

// TODO: Add authMiddleware
exerciseRoutes.get('/', controller.list);
exerciseRoutes.get('/:exerciseId', controller.getById);
