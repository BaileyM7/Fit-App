import type { SupabaseClient } from '@supabase/supabase-js';

// TODO: Initialize Supabase client with service role key
// Used for server-side auth verification and storage access
export let supabase: SupabaseClient;

export function initSupabase(_url: string, _serviceKey: string): void {
  // TODO: createClient(url, serviceKey)
  throw new Error('Not implemented');
}
