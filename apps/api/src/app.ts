import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { errorHandler } from './middleware/errorHandler';
import { routes } from './routes';

export function createApp(): express.Application {
  const app = express();

  // Security middleware
  app.use(helmet());
  app.use(cors());
  app.use(express.json());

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
