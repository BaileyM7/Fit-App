import { Pool } from 'pg';
import type { QueryResult } from 'pg';

// Pool singleton for use by repositories
export let pool: Pool;

export function initDatabase(databaseUrl: string): void {
  pool = new Pool({
    connectionString: databaseUrl,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
  });
}

export async function closeDatabase(): Promise<void> {
  if (pool) {
    await pool.end();
  }
}

export async function query(text: string, params?: unknown[]): Promise<QueryResult> {
  return pool.query(text, params);
}
