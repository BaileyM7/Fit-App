import type { Request, Response, NextFunction } from 'express';

export class ScanController {
  create = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Accept multipart file upload + scanType
    // TODO: Call ScanService.createScan(userId, file, scanType)
    // TODO: Return scan with status 'processing'
    throw new Error('Not implemented');
  };

  list = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get paginated scans for authenticated user
    // TODO: Return PaginatedResponse<ScanResult>
    throw new Error('Not implemented');
  };

  getById = (_req: Request, _res: Response, _next: NextFunction): void => {
    // TODO: Get single scan by ID, verify ownership
    // TODO: Return ApiResponse<ScanResult>
    throw new Error('Not implemented');
  };
}
