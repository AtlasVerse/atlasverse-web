import { NextResponse, type NextRequest } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { localeFromPath, safeNextPath } from '@/server/redirects';

export const dynamic = 'force-dynamic';

/** Target of the e-mail sign-in link: exchanges the one-time code for a session cookie. */
export async function GET(request: NextRequest) {
  const url = request.nextUrl;
  const next = safeNextPath(url.searchParams.get('next'), '/');
  const locale = localeFromPath(next);
  const code = url.searchParams.get('code');

  const supabase = await createSupabaseServerClient();
  if (code && supabase) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, url.origin));
    console.error('[auth] code exchange failed', error.status, error.code);
  }
  return NextResponse.redirect(new URL(`/${locale}/login?error=link`, url.origin));
}
