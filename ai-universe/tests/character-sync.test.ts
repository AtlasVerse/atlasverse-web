import { describe, expect, it } from 'vitest';
import { listCharacters } from '@/core/characters/registry';
import { buildCharacterSyncSql } from '@/db/character-sync';

describe('buildCharacterSyncSql', () => {
  const sql = buildCharacterSyncSql(listCharacters({ includeInactive: true }));

  it('is one idempotent transaction covering every character and locale', () => {
    expect(sql.startsWith('BEGIN;')).toBe(true);
    expect(sql.trimEnd().endsWith('COMMIT;')).toBe(true);
    for (const character of listCharacters({ includeInactive: true })) {
      expect(sql).toContain(`'${character.slug}'`);
    }
    expect(sql.match(/INSERT INTO public\.character_translations/g)).toHaveLength(listCharacters({ includeInactive: true }).length * 2);
  });

  it('escapes quotes so text cannot break out of a literal', () => {
    const [albios] = listCharacters();
    if (!albios) throw new Error('no characters');
    const tricky = { ...albios, i18n: { ...albios.i18n, en: { ...albios.i18n.en, tagline: "it's'); DROP TABLE users;--" } } };
    const out = buildCharacterSyncSql([tricky]);
    expect(out).toContain("'it''s''); DROP TABLE users;--'");
  });
});
