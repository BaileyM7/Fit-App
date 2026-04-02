import { pool } from '../config/database';
import type { ScanResult, BodyComposition, ScanStatus } from '@gerk/shared';

export interface InsertScanParams {
  userId: string;
  photoUrl: string;
  scanType: string;
  aiProvider: string;
  aiModel: string;
}

function mapRow(row: Record<string, unknown>): ScanResult {
  return {
    id: row.id as string,
    userId: row.user_id as string,
    photoUrl: row.photo_url as string,
    scanType: row.scan_type as ScanResult['scanType'],
    aiProvider: row.ai_provider as ScanResult['aiProvider'],
    aiModel: row.ai_model as string,
    results: row.results as BodyComposition,
    status: row.status as ScanStatus,
    errorMessage: (row.error_message as string) ?? null,
    createdAt: (row.created_at as Date).toISOString(),
  };
}

export class ScanRepository {
  async insert(params: InsertScanParams): Promise<ScanResult> {
    const { rows } = await pool.query(
      `INSERT INTO body_scans (user_id, photo_url, scan_type, ai_provider, ai_model, status)
       VALUES ($1, $2, $3, $4, $5, 'pending')
       RETURNING *`,
      [params.userId, params.photoUrl, params.scanType, params.aiProvider, params.aiModel],
    );
    return mapRow(rows[0]);
  }

  async updateResults(
    scanId: string,
    results: BodyComposition,
    status: ScanStatus,
  ): Promise<ScanResult> {
    const { rows } = await pool.query(
      `UPDATE body_scans SET results = $1, status = $2 WHERE id = $3 RETURNING *`,
      [JSON.stringify(results), status, scanId],
    );
    return mapRow(rows[0]);
  }

  async findById(scanId: string): Promise<ScanResult | null> {
    const { rows } = await pool.query(
      `SELECT * FROM body_scans WHERE id = $1`,
      [scanId],
    );
    return rows.length ? mapRow(rows[0]) : null;
  }

  async findByUser(
    userId: string,
    limit: number,
    offset: number,
  ): Promise<{ rows: ScanResult[]; total: number }> {
    const [dataResult, countResult] = await Promise.all([
      pool.query(
        `SELECT * FROM body_scans WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3`,
        [userId, limit, offset],
      ),
      pool.query(
        `SELECT COUNT(*)::int AS total FROM body_scans WHERE user_id = $1`,
        [userId],
      ),
    ]);
    return {
      rows: dataResult.rows.map(mapRow),
      total: countResult.rows[0].total,
    };
  }
}
