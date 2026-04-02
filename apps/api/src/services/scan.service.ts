import type { ScanResult, ScanType } from '@gerk/shared';

export class ScanService {
  async createScan(
    _userId: string,
    _file: Buffer,
    _fileName: string,
    _scanType: ScanType,
  ): Promise<ScanResult> {
    // TODO: 1. Upload photo via StorageService
    // TODO: 2. Insert scan row with status 'processing'
    // TODO: 3. Kick off async AI analysis (fire-and-forget or job queue)
    //          - AIService.analyzeBody(photoUrl, scanType)
    //          - Update scan row with results, status 'completed'
    //          - Award XP via XPService
    // TODO: 4. Return scan immediately (status 'processing')
    throw new Error('Not implemented');
  }

  async getScanById(_scanId: string, _userId: string): Promise<ScanResult> {
    // TODO: Fetch scan, verify ownership
    throw new Error('Not implemented');
  }

  async listScans(
    _userId: string,
    _limit: number,
    _offset: number,
  ): Promise<{ scans: ScanResult[]; total: number }> {
    // TODO: Paginated query
    throw new Error('Not implemented');
  }
}
