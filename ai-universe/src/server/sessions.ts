import 'server-only';
import type { SupabaseClient } from '@supabase/supabase-js';
import { z } from 'zod';
import { getCharacter, getCoordinator } from '@/core/characters/registry';
import type { CharacterDefinition } from '@/core/characters/schema';
import type { StoredMessage } from '@/core/chat/history';
import type { Locale } from '@/i18n/locales';

/**
 * Data access for chat sessions. Every function takes the *user's* Supabase
 * client, so Row-Level Security limits it to the signed-in user's own rows;
 * a session that belongs to someone else simply reads as "not found".
 */

export const MAX_MESSAGE_LENGTH = 4000;
export const RATE_LIMIT_PER_MINUTE = 8;
export const RATE_LIMIT_PER_DAY = 200;

const characterRowSchema = z.object({ id: z.uuid(), slug: z.string(), current_version: z.number().int() });
export type CharacterRow = z.infer<typeof characterRowSchema>;

export async function loadCharacterRows(client: SupabaseClient, slugs: readonly string[]): Promise<CharacterRow[]> {
  const { data, error } = await client
    .from('characters')
    .select('id, slug, current_version')
    .in('slug', [...slugs])
    .eq('status', 'active');
  if (error) throw new Error(`characters query failed: ${error.message}`);
  return z.array(characterRowSchema).parse(data);
}

/** Creates a session with ALBIOS plus the invited specialists; returns its id. */
export async function createSession(
  client: SupabaseClient,
  input: { userId: string; locale: Locale; specialistSlugs: readonly string[] },
): Promise<string> {
  const coordinator = getCoordinator();
  const slugs = [coordinator.slug, ...input.specialistSlugs];
  const rows = await loadCharacterRows(client, slugs);
  if (!rows.some((row) => row.slug === coordinator.slug)) {
    throw new Error('Characters are not synced to the database (run npm run db:characters).');
  }

  const { data: session, error } = await client
    .from('sessions')
    .insert({ user_id: input.userId, locale: input.locale })
    .select('id')
    .single();
  if (error) throw new Error(`session insert failed: ${error.message}`);
  const sessionId = z.object({ id: z.uuid() }).parse(session).id;

  const { error: participantsError } = await client.from('session_participants').insert(
    rows.map((row) => ({
      session_id: sessionId,
      character_id: row.id,
      character_version: row.current_version,
      invited_by_user: true,
    })),
  );
  if (participantsError) throw new Error(`participants insert failed: ${participantsError.message}`);
  return sessionId;
}

const sessionRowSchema = z.object({
  id: z.uuid(),
  title: z.string().nullable(),
  locale: z.string(),
  status: z.enum(['active', 'archived']),
  updated_at: z.string(),
});
export type SessionRow = z.infer<typeof sessionRowSchema>;

export async function listSessions(client: SupabaseClient, limit = 50): Promise<SessionRow[]> {
  const { data, error } = await client
    .from('sessions')
    .select('id, title, locale, status, updated_at')
    .order('updated_at', { ascending: false })
    .limit(limit);
  if (error) throw new Error(`sessions query failed: ${error.message}`);
  return z.array(sessionRowSchema).parse(data);
}

export async function getSession(client: SupabaseClient, sessionId: string): Promise<SessionRow | null> {
  const { data, error } = await client
    .from('sessions')
    .select('id, title, locale, status, updated_at')
    .eq('id', sessionId)
    .maybeSingle();
  if (error) throw new Error(`session query failed: ${error.message}`);
  return data ? sessionRowSchema.parse(data) : null;
}

export interface SessionParticipant {
  characterId: string;
  definition: CharacterDefinition;
}

/** Participants in invitation order (coordinator first), resolved against the registry. */
export async function getParticipants(client: SupabaseClient, sessionId: string): Promise<SessionParticipant[]> {
  const { data, error } = await client
    .from('session_participants')
    .select('character_id, joined_at, left_at, characters(slug)')
    .eq('session_id', sessionId)
    .is('left_at', null)
    .order('joined_at', { ascending: true });
  if (error) throw new Error(`participants query failed: ${error.message}`);

  const rows = z
    .array(z.object({ character_id: z.uuid(), characters: z.object({ slug: z.string() }).nullable() }))
    .parse(data);
  const participants: SessionParticipant[] = [];
  for (const row of rows) {
    const definition = row.characters ? getCharacter(row.characters.slug) : undefined;
    if (definition) participants.push({ characterId: row.character_id, definition });
  }
  return participants.sort((a, b) => Number(b.definition.role === 'coordinator') - Number(a.definition.role === 'coordinator'));
}

const messageRowSchema = z.object({
  id: z.uuid(),
  sender_type: z.enum(['user', 'character', 'system']),
  sender_id: z.uuid().nullable(),
  content_text: z.string().nullable(),
  created_at: z.string(),
});
export type MessageRow = z.infer<typeof messageRowSchema> & StoredMessage;

/** The most recent messages, oldest first. */
export async function getRecentMessages(client: SupabaseClient, sessionId: string, limit = 100): Promise<MessageRow[]> {
  const { data, error } = await client
    .from('messages')
    .select('id, sender_type, sender_id, content_text, created_at')
    .eq('session_id', sessionId)
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw new Error(`messages query failed: ${error.message}`);
  return z.array(messageRowSchema).parse(data).reverse();
}

/** Number of messages the user sent since `since` (across all sessions). */
export async function countUserMessagesSince(client: SupabaseClient, userId: string, since: Date): Promise<number> {
  const { count, error } = await client
    .from('messages')
    .select('id', { count: 'exact', head: true })
    .eq('sender_type', 'user')
    .eq('sender_id', userId)
    .gte('created_at', since.toISOString());
  if (error) throw new Error(`rate limit query failed: ${error.message}`);
  return count ?? 0;
}
