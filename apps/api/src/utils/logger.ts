import type { Logger } from 'pino';

// TODO: Initialize pino logger with appropriate config
// Dev: pino-pretty for human-readable output
// Prod: JSON structured logging
export let logger: Logger;

export function initLogger(_nodeEnv: string): void {
  // TODO: Create pino logger
  // if (nodeEnv === 'development') use pino-pretty transport
  throw new Error('Not implemented');
}
