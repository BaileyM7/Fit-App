import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env';
import { logger } from './utils/logger';
import { errorHandler } from './middleware/errorHandler';
import { routes } from './routes';

export function createApp(): express.Application {
  const app = express();

  // Security middleware
  app.use(helmet());

  // CORS with allowed origins from env
  const allowedOrigins = env.NODE_ENV === 'production'
    ? [env.SUPABASE_URL]
    : ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:8081'];
  app.use(cors({ origin: allowedOrigins, credentials: true }));

  // Body parsing
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Request logging
  app.use((req, _res, next) => {
    logger.info({ method: req.method, url: req.url }, 'incoming request');
    next();
  });

  // Health check (no auth required)
  app.get('/api/v1/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // API routes
  app.use('/api/v1', routes);

  // Global error handler (must be last)
  app.use(errorHandler);

  return app;
}
