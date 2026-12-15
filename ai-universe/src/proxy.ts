import createMiddleware from 'next-intl/middleware';
import { type NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';
import { refreshSupabaseSession } from './lib/supabase/proxy';

// Detects the visitor's language (cookie, then Accept-Language, then Turkish)
// and redirects "/" to "/tr" or "/en".
const intlMiddleware = createMiddleware(routing);

export default async function proxy(request: NextRequest) {
  // API routes are language-neutral; pages get locale routing.
  const response = request.nextUrl.pathname.startsWith('/api/') ? NextResponse.next() : intlMiddleware(request);
  return refreshSupabaseSession(request, response);
}

export const config = {
  matcher: ['/((?!_next|_vercel|.*\\..*).*)'],
};
