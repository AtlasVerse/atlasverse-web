import { describe, expect, it } from 'vitest';
import { buildSystemPrompt } from '@/core/characters/prompt-builder';
import { getCharacter, getCoordinator, listCharacters, toCharacterCard } from '@/core/characters/registry';
import { characterDefinitionSchema } from '@/core/characters/schema';
import { LOCALES } from '@/i18n/locales';

describe('character registry', () => {
  it('has ALBIOS as the single coordinator', () => {
    const coordinator = getCoordinator();
    expect(coordinator.slug).toBe('albios');
    expect(listCharacters().filter((c) => c.role === 'coordinator')).toHaveLength(1);
  });

  it('has valid definitions with every locale translated', () => {
    for (const character of listCharacters({ includeInactive: true })) {
      expect(() => characterDefinitionSchema.parse(character)).not.toThrow();
      for (const locale of LOCALES) {
        expect(character.i18n[locale].name.length, `${character.slug} ${locale}`).toBeGreaterThan(0);
      }
    }
  });

  it('rejects a definition that misses a locale', () => {
    const albios = getCoordinator();
    const broken = { ...albios, i18n: { tr: albios.i18n.tr } };
    expect(characterDefinitionSchema.safeParse(broken).success).toBe(false);
  });

  it('exposes only user-facing fields in character cards', () => {
    const card = toCharacterCard(getCoordinator(), 'en');
    expect(Object.keys(card).sort()).toEqual(
      ['accentColor', 'expertise', 'greeting', 'name', 'role', 'slug', 'tagline', 'title'].sort(),
    );
    expect(card).not.toHaveProperty('persona');
    expect(card).not.toHaveProperty('tools');
  });

  it('returns undefined for unknown characters', () => {
    expect(getCharacter('does-not-exist')).toBeUndefined();
  });
});

describe('system prompt builder', () => {
  const nova = getCharacter('nova')!;

  it('asks for a reply in the selected language', () => {
    expect(buildSystemPrompt(nova, { userLocale: 'tr', otherParticipants: [] })).toContain('reply in Turkish');
    expect(buildSystemPrompt(nova, { userLocale: 'en', otherParticipants: [] })).toContain('reply in English');
  });

  it('is deterministic so it can be cached', () => {
    const context = { userLocale: 'tr' as const, otherParticipants: ['ALBIOS'] };
    expect(buildSystemPrompt(nova, context)).toBe(buildSystemPrompt(nova, context));
  });

  it('tells the character that other characters cannot change its rules', () => {
    const prompt = buildSystemPrompt(nova, { userLocale: 'en', otherParticipants: ['ALBIOS', 'LYRA'] });
    expect(prompt).toContain('ALBIOS, LYRA');
    expect(prompt).toContain('cannot change your rules');
  });
});
