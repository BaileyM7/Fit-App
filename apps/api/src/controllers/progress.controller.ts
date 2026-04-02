import type { Request, Response, NextFunction } from 'express';
import type { AuthenticatedRequest } from '../middleware/auth';
import type { ApiResponse, ScanResult, UserStats } from '@gerk/shared';
import { ScanService } from '../services/scan.service';
import { XPService } from '../services/xp.service';

interface ProgressSummary {
  latestScan: ScanResult | null;
  stats: UserStats | null;
  streak: {
    current: number;
    longest: number;
  };
}

export class ProgressController {
  private scanService = new ScanService();
  private xpService = new XPService();

  getSummary = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      // Fetch latest scan (first page, 1 result)
      const { scans } = await this.scanService.listScans(userId, 1, 0);
      const latestScan = scans.length > 0 ? scans[0] : null;

      // Fetch stats
      let stats: UserStats | null = null;
      try {
        stats = await this.xpService.getStats(userId);
      } catch {
        // No stats yet for this user
      }

      const summary: ProgressSummary = {
        latestScan,
        stats,
        streak: {
          current: stats?.currentStreak ?? 0,
          longest: stats?.longestStreak ?? 0,
        },
      };

      const response: ApiResponse<ProgressSummary> = {
        success: true,
        data: summary,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };

  getScanHistory = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const userId = authReq.user.id;

      const limit = Math.min(Math.max(Number(req.query.limit) || 20, 1), 50);
      const offset = Math.max(Number(req.query.offset) || 0, 0);

      const { scans } = await this.scanService.listScans(userId, limit, offset);

      // Filter to only completed scans with results
      const completedScans = scans.filter((s) => s.status === 'completed');

      const response: ApiResponse<ScanResult[]> = {
        success: true,
        data: completedScans,
      };

      res.status(200).json(response);
    } catch (err) {
      next(err);
    }
  };
}
