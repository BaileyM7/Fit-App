import type { RequestHandler, Request } from 'express';
import rateLimit from 'express-rate-limit';
import type { AuthenticatedRequest } from './auth';

// Body scan uploads: max 5 per hour (AI API calls are expensive)
// Keyed by authenticated user ID
export function createScanRateLimit(): RequestHandler {
  return rateLimit({
    windowMs: 60 * 60 * 1000,
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req: Request) => (req as AuthenticatedRequest).user?.id ?? req.ip ?? 'unknown',
    message: { error: { code: 'RATE_LIMITED', message: 'Too many scan requests. Limit is 5 per hour.' } },
  });
}

// Auth endpoints: max 10 per minute (brute force protection)
// Keyed by IP
export function createAuthRateLimit(): RequestHandler {
  return rateLimit({
    windowMs: 60 * 1000,
    max: 10,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: (req: Request) => req.ip ?? 'unknown',
    message: { error: { code: 'RATE_LIMITED', message: 'Too many auth requests. Limit is 10 per minute.' } },
  });
}
