/**
 * Single source of truth for supported languages.
 *
 * To add a language: add an entry here, add messages/<code>.json with the same
 * keys as tr.json, and add the language to every character definition. The test
 * suite fails until all three are complete. No core code changes are needed.
 */
export const LOCALES = ['tr', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'tr';

export interface LocaleMeta {
  /** Name of the language in that language, shown in the language switcher. */
  nativeName: string;
  /** English name, used in model instructions so the canonical prompt stays in one language. */
  englishName: string;
  /** BCP 47 tag used for Intl formatting and for speech services. */
  bcp47: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  tr: { nativeName: 'Türkçe', englishName: 'Turkish', bcp47: 'tr-TR', dir: 'ltr' },
  en: { nativeName: 'English', englishName: 'English', bcp47: 'en-GB', dir: 'ltr' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}
