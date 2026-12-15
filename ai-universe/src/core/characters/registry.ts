import type { Locale } from '@/i18n/locales';
import { characterDefinitionSchema, type CharacterDefinition, type CharacterLocalization } from './schema';
import { albios } from './seed/albios';
import { koda, lyra, nova, orion } from './seed/specialists';

/**
 * Character registry.
 *
 * Phase 1 loads the seed definitions in this folder. From phase 2 the same
 * interface is backed by the `characters` / `character_versions` tables, so
 * adding a character becomes a data change rather than a code change.
 */
const SEED: readonly CharacterDefinition[] = [albios, nova, lyra, orion, koda];

function loadRegistry(seed: readonly CharacterDefinition[]): ReadonlyMap<string, CharacterDefinition> {
  const map = new Map<string, CharacterDefinition>();
  for (const raw of seed) {
    const character = characterDefinitionSchema.parse(raw);
    if (map.has(character.slug)) {
      throw new Error(`Duplicate character slug: ${character.slug}`);
    }
    map.set(character.slug, character);
  }
  const coordinators = [...map.values()].filter((c) => c.role === 'coordinator');
  if (coordinators.length !== 1) {
    throw new Error(`Exactly one coordinator is required, found ${coordinators.length}`);
  }
  return map;
}

const registry = loadRegistry(SEED);

export function listCharacters(options: { includeInactive?: boolean } = {}): CharacterDefinition[] {
  const all = [...registry.values()];
  return options.includeInactive ? all : all.filter((c) => c.status === 'active');
}

export function getCharacter(slug: string): CharacterDefinition | undefined {
  return registry.get(slug);
}

export function getCoordinator(): CharacterDefinition {
  const coordinator = [...registry.values()].find((c) => c.role === 'coordinator');
  if (!coordinator) throw new Error('Coordinator missing from registry');
  return coordinator;
}

/** Serializable, user-facing view of a character for one locale (safe to send to the browser). */
export interface CharacterCard extends CharacterLocalization {
  slug: string;
  role: CharacterDefinition['role'];
  accentColor: string;
}

export function toCharacterCard(character: CharacterDefinition, locale: Locale): CharacterCard {
  return {
    slug: character.slug,
    role: character.role,
    accentColor: character.accentColor,
    ...character.i18n[locale],
  };
}
