import type { ScanResult, ScanType, BodyComposition, AIProvider, ScanStatus } from '@gerk/shared';

export interface InsertScanParams {
  userId: string;
  photoUrl: string;
  scanType: ScanType;
  aiProvider: AIProvider;
  aiModel: string;
}

export class ScanRepository {
  async insert(_params: InsertScanParams): Promise<ScanResult> {
    // TODO: INSERT INTO body_scans (...) RETURNING *
    throw new Error('Not implemented');
  }

  async updateResults(
    _scanId: string,
    _results: BodyComposition,
    _status: ScanStatus,
  ): Promise<ScanResult> {
    // TODO: UPDATE body_scans SET results = $1, status = $2 WHERE id = $3
    throw new Error('Not implemented');
  }

  async findById(_scanId: string): Promise<ScanResult | null> {
    // TODO: SELECT * FROM body_scans WHERE id = $1
    throw new Error('Not implemented');
  }

  async findByUser(
    _userId: string,
    _limit: number,
    _offset: number,
  ): Promise<{ rows: ScanResult[]; total: number }> {
    // TODO: SELECT + COUNT with pagination
    throw new Error('Not implemented');
  }
}
