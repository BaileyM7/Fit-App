import type { Request, Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth';
import type { ApiResponse, PaginatedResponse, ScanResult } from '@gerk/shared';
import { createScanSchema, scanIdParamSchema, scanListQuerySchema } from '@gerk/shared';
import { ScanService } from '../services/scan.service';
import { ValidationError } from '../utils/errors';

export class ScanController {
  private scanService = new ScanService();

  create = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      // Validate scanType from body
      const parseResult = createScanSchema.safeParse(req.body);
      if (!parseResult.success) {
        throw new ValidationError(parseResult.error.flatten());
      }
      const { scanType } = parseResult.data;

      let fileBuffer: Buffer;
      let fileName: string;

      // Check for multer-style file upload
      const multerFile = (req as unknown as { file?: { buffer: Buffer; originalname: string } }).file;
      if (multerFile) {
        fileBuffer = multerFile.buffer;
        fileName = multerFile.originalname;
      } else if (req.body.image) {
        // Fallback: accept base64-encoded image in body
        const base64Data = req.body.image.replace(/^data:image\/\w+;base64,/, '');
        fileBuffer = Buffer.from(base64Data, 'base64');
        fileName = req.body.fileName ?? 'scan.jpg';
      } else {
        throw new ValidationError({ image: 'Image file or base64 image data is required' });
      }

      const scan = await this.scanService.createScan(userId, fileBuffer, fileName, scanType);

      const response: ApiResponse<ScanResult> = {
        success: true,
        data: scan,
      };

      res.status(201).json(response);
    } catch (err) {
      next(err);
    }
  };

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const parseResult = scanListQuerySchema.safeParse(req.query);
      if (!parseResult.success) {
        throw new ValidationError(parseResult.error.flatten());
      }
      const { limit, offset } = parseResult.data;

      const { scans, total } = await this.scanService.listScans(userId, limit, offset);

      const response: PaginatedResponse<ScanResult> = {
        success: true,
        data: scans,
        total,
        page: Math.floor(offset / limit) + 1,
        limit,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const parseResult = scanIdParamSchema.safeParse(req.params);
      if (!parseResult.success) {
        throw new ValidationError(parseResult.error.flatten());
      }
      const { scanId } = parseResult.data;

      const scan = await this.scanService.getScanById(scanId, userId);

      const response: ApiResponse<ScanResult> = {
        success: true,
        data: scan,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };
}
