import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

// Detects the visitor's language (cookie, then Accept-Language, then Turkish)
// and redirects "/" to "/tr" or "/en".
export default createMiddleware(routing);

export const config = {
  matcher: '/((?!api|_next|_vercel|.*\\..*).*)',
};
