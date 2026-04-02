import type { Pool as PgPool } from 'pg';

// TODO: Initialize pg Pool from DATABASE_URL
// Export pool singleton for use by repositories
export let pool: PgPool;

export function initDatabase(_databaseUrl: string): void {
  // TODO: Create Pool with connection string
  // TODO: Set pool max connections, idle timeout
  throw new Error('Not implemented');
}

export async function closeDatabase(): Promise<void> {
  // TODO: Gracefully close pool on shutdown
  throw new Error('Not implemented');
}
