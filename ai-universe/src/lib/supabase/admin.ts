import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { env } from '@/lib/env';
import { getSupabasePublicConfig } from './config';

/**
 * Privileged client for server-only writes that users must not be able to
 * forge: character replies, usage records and audit logs. It bypasses RLS, so
 * callers must check ownership themselves before using it.
 */
export function createSupabaseAdminClient(): SupabaseClient | null {
  const config = getSupabasePublicConfig();
  if (!config || !env.SUPABASE_SECRET_KEY) return null;
  return createClient(config.url, env.SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
