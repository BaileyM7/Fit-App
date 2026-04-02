import type { Request, Response, NextFunction } from 'express';

export class ProgressController {
  getSummary = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Composite endpoint: latest scan + stats + streak info
    // TODO: Return ApiResponse<{ latestScan, stats, streak }>
    throw new Error('Not implemented');
  };

  getScanHistory = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Scan history with ratings over time for each muscle group
    // TODO: Return ApiResponse<ScanResult[]>
    throw new Error('Not implemented');
  };
}
