import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

export const authRoutes = Router();
const controller = new AuthController();

authRoutes.post('/signup', controller.signup);
authRoutes.post('/login', controller.login);
authRoutes.post('/logout', controller.logout);
authRoutes.get('/me', controller.me);
