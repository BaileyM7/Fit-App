import type { ScanResult, ScanType } from '@gerk/shared';
import { XP_AWARDS } from '@gerk/shared';
import { ScanRepository } from '../repositories/scan.repo';
import { StorageService } from './storage.service';
import { AIService } from './ai.service';
import { XPService } from './xp.service';
import { NotFoundError, ForbiddenError } from '../utils/errors';

export class ScanService {
  private scanRepo = new ScanRepository();
  private storageService = new StorageService();
  private aiService = new AIService();
  private xpService = new XPService();

  async createScan(
    userId: string,
    file: Buffer,
    fileName: string,
    scanType: ScanType,
  ): Promise<ScanResult> {
    // 1. Upload photo to storage
    const storagePath = await this.storageService.uploadScanPhoto(userId, file, fileName);

    // 2. Insert scan row with status 'processing'
    const scan = await this.scanRepo.insert({
      userId,
      photoUrl: storagePath,
      scanType,
      aiProvider: this.aiService.getProvider(),
      aiModel: this.aiService.getModel(),
    });

    // 3. Fire-and-forget: AI analysis + update scan + award XP
    this.processInBackground(scan.id, storagePath, scanType, userId).catch((err) => {
      console.error(`[ScanService] Background processing failed for scan ${scan.id}:`, err);
    });

    // 4. Return scan immediately (still 'processing')
    return scan;
  }

  private async processInBackground(
    scanId: string,
    storagePath: string,
    scanType: ScanType,
    userId: string,
  ): Promise<void> {
    try {
      // Get a signed URL for the AI to access
      const imageUrl = await this.storageService.getScanPhotoUrl(storagePath);

      // Run AI analysis
      const results = await this.aiService.analyzeBody(imageUrl, scanType);

      // Update scan with results
      await this.scanRepo.updateResults(scanId, results, 'completed');

      // Award XP for completed scan
      await this.xpService.award(userId, 'scan_completed', XP_AWARDS.SCAN_COMPLETED);
    } catch (err) {
      console.error(`[ScanService] AI analysis failed for scan ${scanId}:`, err);
      // Mark scan as failed
      await this.scanRepo.updateResults(
        scanId,
        {
          overallBodyFatEstimate: '',
          muscleGroups: {
            chest: { rating: 0, note: '' },
            back: { rating: 0, note: '' },
            shoulders: { rating: 0, note: '' },
            arms: { rating: 0, note: '' },
            core: { rating: 0, note: '' },
            legs: { rating: 0, note: '' },
          },
          focusAreas: [],
          confidence: 0,
        },
        'failed',
      );
    }
  }

  async getScanById(scanId: string, userId: string): Promise<ScanResult> {
    const scan = await this.scanRepo.findById(scanId);

    if (!scan) {
      throw new NotFoundError('Scan', scanId);
    }

    if (scan.userId !== userId) {
      throw new ForbiddenError('You do not have access to this scan');
    }

    return scan;
  }

  async listScans(
    userId: string,
    limit: number,
    offset: number,
  ): Promise<{ scans: ScanResult[]; total: number }> {
    const { rows, total } = await this.scanRepo.findByUser(userId, limit, offset);
    return { scans: rows, total };
  }
}
