import 'server-only';
import { headers } from 'next/headers';

/**
 * Public origin used in e-mail links. NEXT_PUBLIC_SITE_URL wins when set;
 * otherwise the request's host is used. Supabase additionally only accepts
 * redirect targets on its allow-list, so a forged Host header cannot point a
 * login link at another site.
 */
export async function getSiteOrigin(): Promise<string> {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/+$/, '');
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}
