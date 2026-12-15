import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DEFAULT_LOCALE, LOCALE_META, LOCALES } from '@/i18n/locales';

type Messages = { [key: string]: string | Messages };

function loadMessages(locale: string): Messages {
  const file = path.resolve(import.meta.dirname, '..', 'messages', `${locale}.json`);
  return JSON.parse(readFileSync(file, 'utf8')) as Messages;
}

function flattenKeys(messages: Messages, prefix = ''): string[] {
  return Object.entries(messages).flatMap(([key, value]) => {
    const full = prefix ? `${prefix}.${key}` : key;
    return typeof value === 'string' ? [full] : flattenKeys(value, full);
  });
}

function flattenValues(messages: Messages): string[] {
  return Object.values(messages).flatMap((value) => (typeof value === 'string' ? [value] : flattenValues(value)));
}

describe('localization', () => {
  it('uses Turkish as the default language and supports English', () => {
    expect(DEFAULT_LOCALE).toBe('tr');
    expect(LOCALES).toContain('en');
  });

  it('has metadata for every locale', () => {
    for (const locale of LOCALES) {
      expect(LOCALE_META[locale].nativeName.length).toBeGreaterThan(0);
    }
  });

  it('has exactly the same message keys in every locale', () => {
    const reference = flattenKeys(loadMessages(DEFAULT_LOCALE)).sort();
    for (const locale of LOCALES) {
      expect(flattenKeys(loadMessages(locale)).sort(), `messages/${locale}.json`).toEqual(reference);
    }
  });

  it('has no empty translations', () => {
    for (const locale of LOCALES) {
      for (const value of flattenValues(loadMessages(locale))) {
        expect(value.trim().length, `empty value in messages/${locale}.json`).toBeGreaterThan(0);
      }
    }
  });

  it.each(LOCALES)('explains every policy decision in %s', (locale) => {
    const policy = loadMessages(locale).policy as Messages;
    for (const code of [
      'approval_required',
      'grant_revoked',
      'grant_expired',
      'character_not_authorized',
      'turn_limit_reached',
      'token_budget_exceeded',
    ]) {
      expect(policy[code], `${locale}: policy.${code}`).toBeTruthy();
    }
  });
});
