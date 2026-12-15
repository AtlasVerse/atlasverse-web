import type { CharacterDefinition } from '@/core/characters/schema';
import { LOCALES } from '@/i18n/locales';

/**
 * Generates idempotent SQL that copies the character registry into the
 * database (characters, immutable versions, translations). Running it twice
 * changes nothing; changing a definition requires bumping its `version`.
 */

function literal(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

function textArray(values: readonly string[]): string {
  return values.length === 0 ? `'{}'::text[]` : `ARRAY[${values.map(literal).join(', ')}]::text[]`;
}

function json(value: unknown): string {
  return `${literal(JSON.stringify(value))}::jsonb`;
}

export function buildCharacterSyncSql(characters: readonly CharacterDefinition[]): string {
  const statements: string[] = ['BEGIN;'];

  for (const c of characters) {
    const characterId = `(SELECT id FROM public.characters WHERE slug = ${literal(c.slug)})`;

    statements.push(
      `INSERT INTO public.characters (slug, role, status, accent_color, current_version)
VALUES (${literal(c.slug)}, ${literal(c.role)}, ${literal(c.status)}, ${literal(c.accentColor)}, ${c.version})
ON CONFLICT (slug) DO UPDATE SET role = EXCLUDED.role, status = EXCLUDED.status,
  accent_color = EXCLUDED.accent_color, current_version = EXCLUDED.current_version;`,
    );

    statements.push(
      `INSERT INTO public.character_versions (character_id, version, persona, model_tier, tools, memory_policy, autonomy)
VALUES (${characterId}, ${c.version}, ${json(c.persona)}, ${literal(c.modelTier)}, ${textArray(c.tools)}, ${json(c.memoryPolicy)}, ${json(c.autonomy)})
ON CONFLICT (character_id, version) DO NOTHING;`,
    );

    for (const locale of LOCALES) {
      const t = c.i18n[locale];
      statements.push(
        `INSERT INTO public.character_translations (character_id, locale, name, title, tagline, greeting, expertise)
VALUES (${characterId}, ${literal(locale)}, ${literal(t.name)}, ${literal(t.title)}, ${literal(t.tagline)}, ${literal(t.greeting)}, ${textArray(t.expertise)})
ON CONFLICT (character_id, locale) DO UPDATE SET name = EXCLUDED.name, title = EXCLUDED.title,
  tagline = EXCLUDED.tagline, greeting = EXCLUDED.greeting, expertise = EXCLUDED.expertise;`,
      );
    }
  }

  statements.push('COMMIT;');
  return `${statements.join('\n\n')}\n`;
}
