import type { RequestHandler } from 'express';

// TODO: Configure rate limiters for sensitive endpoints
// Body scan uploads: max 5 per hour (AI API calls are expensive)
// Auth endpoints: max 10 per minute (brute force protection)

export function createScanRateLimit(): RequestHandler {
  // TODO: Use express-rate-limit with windowMs: 60 * 60 * 1000, max: 5
  throw new Error('Not implemented');
}

export function createAuthRateLimit(): RequestHandler {
  // TODO: Use express-rate-limit with windowMs: 60 * 1000, max: 10
  throw new Error('Not implemented');
}
