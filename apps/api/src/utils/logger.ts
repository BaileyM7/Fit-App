import pino from 'pino';
import type { Logger } from 'pino';

// Dev: pino-pretty for human-readable output
// Prod: JSON structured logging
export let logger: Logger;

export function initLogger(nodeEnv: string): void {
  if (nodeEnv === 'development') {
    logger = pino({
      level: 'debug',
      transport: {
        target: 'pino-pretty',
        options: {
          colorize: true,
        },
      },
    });
  } else {
    logger = pino({
      level: 'info',
    });
  }
}
