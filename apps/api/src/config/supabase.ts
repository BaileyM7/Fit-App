import { createClient } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';

// Supabase client with service role key
// Used for server-side auth verification and storage access
export let supabase: SupabaseClient;

export function initSupabase(url: string, serviceKey: string): void {
  supabase = createClient(url, serviceKey);
}
