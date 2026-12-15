import 'server-only';
import { createServerClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';
import { getSupabasePublicConfig } from './config';

/**
 * Supabase client acting as the signed-in user. Every query runs under the
 * user's identity, so Row-Level Security decides what it can read and write.
 * Returns null while Supabase is not configured.
 */
export async function createSupabaseServerClient(): Promise<SupabaseClient | null> {
  // Read cookies first so pages that depend on the signed-in user are always
  // rendered per request, even in a build made without Supabase settings.
  const cookieStore = await cookies();
  const config = getSupabasePublicConfig();
  if (!config) return null;

  return createServerClient(config.url, config.publishableKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll: (cookiesToSet) => {
        try {
          for (const { name, value, options } of cookiesToSet) cookieStore.set(name, value, options);
        } catch {
          // Server Components cannot set cookies; the proxy refreshes the session instead.
        }
      },
    },
  });
}

export interface CurrentUser {
  id: string;
  email: string | null;
}

/** The verified signed-in user, or null (signed out or Supabase not configured). */
export async function getCurrentUser(): Promise<CurrentUser | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;
  // getClaims verifies the token's signature; never trust an unverified session cookie.
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims?.sub) return null;
  return { id: data.claims.sub, email: typeof data.claims.email === 'string' ? data.claims.email : null };
}
