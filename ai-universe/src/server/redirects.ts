import { isLocale, DEFAULT_LOCALE, type Locale } from '@/i18n/locales';

/**
 * Returns a safe same-site path for post-login redirects, or the fallback.
 * Rejects absolute URLs, protocol-relative URLs ("//evil.example") and
 * backslash tricks, so a crafted link cannot send users to another site.
 */
export function safeNextPath(value: unknown, fallback: string): string {
  if (typeof value !== 'string' || value.length > 512) return fallback;
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('\\')) return fallback;
  if (/[\u0000-\u001f]/.test(value)) return fallback;
  return value;
}

/** The locale encoded in a path such as "/en/universe", or the default. */
export function localeFromPath(path: string): Locale {
  const segment = path.split('/')[1] ?? '';
  return isLocale(segment) ? segment : DEFAULT_LOCALE;
}
