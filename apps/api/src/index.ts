import { env } from './config/env';
import { initLogger, logger } from './utils/logger';
import { initDatabase, closeDatabase } from './config/database';
import { initSupabase } from './config/supabase';
import { createApp } from './app';

// Initialize config
initLogger(env.NODE_ENV);
initDatabase(env.DATABASE_URL);
initSupabase(env.SUPABASE_URL, env.SUPABASE_SERVICE_KEY);

const app = createApp();

const server = app.listen(env.PORT, () => {
  logger.info(`Gerk API server running on port ${env.PORT}`);
});

// Graceful shutdown
function shutdown(signal: string) {
  logger.info(`${signal} received. Shutting down gracefully...`);
  server.close(async () => {
    await closeDatabase();
    logger.info('Server closed');
    process.exit(0);
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
