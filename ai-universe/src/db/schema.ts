import { sql } from 'drizzle-orm';
import {
  boolean,
  check,
  index,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  vector,
} from 'drizzle-orm/pg-core';

/**
 * AtlasVerse AI Universe database schema (PostgreSQL + pgvector).
 *
 * Security model:
 * - Row-Level Security is enabled on every table. With no policies defined yet,
 *   browser roles can read or write nothing; only the server (service role)
 *   can. Per-user policies keyed on the signed-in user are added together with
 *   authentication in phase 2.
 * - Memories are scoped to (user, character). Another character can read them
 *   only through an explicit, revocable row in memory_access_grants.
 * - audit_logs is append-only (enforced by a trigger in the migrations).
 */

const id = () => uuid('id').primaryKey().defaultRandom();
const createdAt = () => timestamp('created_at', { withTimezone: true }).notNull().defaultNow();
const locale = () => text('locale').notNull();

export const characterRole = pgEnum('character_role', ['coordinator', 'specialist']);
export const characterStatus = pgEnum('character_status', ['active', 'draft', 'retired']);
export const sessionStatus = pgEnum('session_status', ['active', 'archived']);
export const senderType = pgEnum('sender_type', ['user', 'character', 'system']);
export const messageModality = pgEnum('message_modality', ['text', 'voice']);
export const memoryKind = pgEnum('memory_kind', ['fact', 'preference', 'summary']);
export const runStatus = pgEnum('run_status', ['running', 'waiting_approval', 'completed', 'stopped', 'failed']);
export const approvalStatus = pgEnum('approval_status', ['pending', 'approved', 'rejected', 'expired']);

// ---------------------------------------------------------------------------
// Users
// ---------------------------------------------------------------------------

/** One row per account. `id` equals the auth provider's user id. */
export const users = pgTable(
  'users',
  {
    id: uuid('id').primaryKey(),
    email: text('email').notNull(),
    displayName: text('display_name'),
    locale: text('locale').notNull().default('tr'),
    ageConfirmedAt: timestamp('age_confirmed_at', { withTimezone: true }),
    createdAt: createdAt(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (t) => [uniqueIndex('users_email_key').on(t.email)],
).enableRLS();

export const userSettings = pgTable('user_settings', {
  userId: uuid('user_id')
    .primaryKey()
    .references(() => users.id, { onDelete: 'cascade' }),
  voiceEnabled: boolean('voice_enabled').notNull().default(false),
  storeVoiceRecordings: boolean('store_voice_recordings').notNull().default(false),
  memoryEnabled: boolean('memory_enabled').notNull().default(false),
  updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
}).enableRLS();

// ---------------------------------------------------------------------------
// Characters
// ---------------------------------------------------------------------------

export const characters = pgTable('characters', {
  id: id(),
  slug: text('slug').notNull().unique(),
  role: characterRole('role').notNull(),
  status: characterStatus('status').notNull().default('draft'),
  accentColor: text('accent_color').notNull(),
  currentVersion: integer('current_version').notNull().default(1),
  createdAt: createdAt(),
}).enableRLS();

/** Immutable snapshot of a character's behaviour. Sessions pin the version they started with. */
export const characterVersions = pgTable(
  'character_versions',
  {
    characterId: uuid('character_id')
      .notNull()
      .references(() => characters.id, { onDelete: 'cascade' }),
    version: integer('version').notNull(),
    persona: jsonb('persona').notNull(),
    modelTier: text('model_tier').notNull(),
    tools: text('tools').array().notNull().default(sql`'{}'::text[]`),
    memoryPolicy: jsonb('memory_policy').notNull(),
    autonomy: jsonb('autonomy').notNull(),
    createdAt: createdAt(),
  },
  (t) => [primaryKey({ columns: [t.characterId, t.version] })],
).enableRLS();

export const characterTranslations = pgTable(
  'character_translations',
  {
    characterId: uuid('character_id')
      .notNull()
      .references(() => characters.id, { onDelete: 'cascade' }),
    locale: locale(),
    name: text('name').notNull(),
    title: text('title').notNull(),
    tagline: text('tagline').notNull(),
    greeting: text('greeting').notNull(),
    expertise: text('expertise').array().notNull(),
  },
  (t) => [primaryKey({ columns: [t.characterId, t.locale] })],
).enableRLS();

export const characterVoices = pgTable(
  'character_voices',
  {
    characterId: uuid('character_id')
      .notNull()
      .references(() => characters.id, { onDelete: 'cascade' }),
    locale: locale(),
    provider: text('provider').notNull(),
    voiceId: text('voice_id').notNull(),
  },
  (t) => [primaryKey({ columns: [t.characterId, t.locale] })],
).enableRLS();

// ---------------------------------------------------------------------------
// Sessions and messages
// ---------------------------------------------------------------------------

export const sessions = pgTable(
  'sessions',
  {
    id: id(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    title: text('title'),
    locale: locale(),
    status: sessionStatus('status').notNull().default('active'),
    createdAt: createdAt(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [index('sessions_user_idx').on(t.userId, t.updatedAt)],
).enableRLS();

export const sessionParticipants = pgTable(
  'session_participants',
  {
    sessionId: uuid('session_id')
      .notNull()
      .references(() => sessions.id, { onDelete: 'cascade' }),
    characterId: uuid('character_id')
      .notNull()
      .references(() => characters.id),
    characterVersion: integer('character_version').notNull(),
    invitedByUser: boolean('invited_by_user').notNull().default(true),
    joinedAt: timestamp('joined_at', { withTimezone: true }).notNull().defaultNow(),
    leftAt: timestamp('left_at', { withTimezone: true }),
  },
  (t) => [primaryKey({ columns: [t.sessionId, t.characterId] })],
).enableRLS();

export const messages = pgTable(
  'messages',
  {
    id: id(),
    sessionId: uuid('session_id')
      .notNull()
      .references(() => sessions.id, { onDelete: 'cascade' }),
    correlationId: uuid('correlation_id'),
    senderType: senderType('sender_type').notNull(),
    /** users.id or characters.id depending on sender_type; null for system. */
    senderId: uuid('sender_id'),
    /** Empty array means the whole session. */
    recipientIds: uuid('recipient_ids').array().notNull().default(sql`'{}'::uuid[]`),
    intent: text('intent').notNull(),
    payload: jsonb('payload').notNull().default({}),
    contentText: text('content_text'),
    contentLocale: text('content_locale'),
    modality: messageModality('modality').notNull().default('text'),
    inputTokens: integer('input_tokens'),
    outputTokens: integer('output_tokens'),
    createdAt: createdAt(),
  },
  (t) => [index('messages_session_idx').on(t.sessionId, t.createdAt)],
).enableRLS();

// ---------------------------------------------------------------------------
// Controlled memory
// ---------------------------------------------------------------------------

/** Embedding size of the planned embedding model (1024 dimensions). */
export const EMBEDDING_DIMENSIONS = 1024;

export const memories = pgTable(
  'memories',
  {
    id: id(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    /** Owning character. */
    characterId: uuid('character_id')
      .notNull()
      .references(() => characters.id, { onDelete: 'cascade' }),
    kind: memoryKind('kind').notNull(),
    content: text('content').notNull(),
    contentLocale: text('content_locale').notNull(),
    embedding: vector('embedding', { dimensions: EMBEDDING_DIMENSIONS }),
    sourceMessageId: uuid('source_message_id').references(() => messages.id, { onDelete: 'set null' }),
    expiresAt: timestamp('expires_at', { withTimezone: true }),
    createdAt: createdAt(),
  },
  (t) => [
    index('memories_owner_idx').on(t.userId, t.characterId),
    index('memories_embedding_idx').using('hnsw', t.embedding.op('vector_cosine_ops')),
  ],
).enableRLS();

/** The user's explicit permission for one character to read another character's memories. */
export const memoryAccessGrants = pgTable(
  'memory_access_grants',
  {
    id: id(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    ownerCharacterId: uuid('owner_character_id')
      .notNull()
      .references(() => characters.id, { onDelete: 'cascade' }),
    readerCharacterId: uuid('reader_character_id')
      .notNull()
      .references(() => characters.id, { onDelete: 'cascade' }),
    createdAt: createdAt(),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
  },
  (t) => [
    index('memory_access_grants_lookup_idx').on(t.userId, t.readerCharacterId),
    check('memory_access_grants_distinct_chk', sql`${t.ownerCharacterId} <> ${t.readerCharacterId}`),
  ],
).enableRLS();

// ---------------------------------------------------------------------------
// Authorised autonomous collaboration
// ---------------------------------------------------------------------------

export const collaborationGrants = pgTable(
  'collaboration_grants',
  {
    id: id(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    sessionId: uuid('session_id')
      .notNull()
      .references(() => sessions.id, { onDelete: 'cascade' }),
    goal: text('goal').notNull(),
    characterIds: uuid('character_ids').array().notNull(),
    maxTurns: integer('max_turns').notNull(),
    maxTokens: integer('max_tokens').notNull(),
    requiresApprovalFor: text('requires_approval_for').array().notNull().default(sql`'{}'::text[]`),
    expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
    revokedAt: timestamp('revoked_at', { withTimezone: true }),
    createdAt: createdAt(),
  },
  (t) => [
    check('collaboration_grants_turns_chk', sql`${t.maxTurns} between 1 and 200`),
    check('collaboration_grants_tokens_chk', sql`${t.maxTokens} > 0`),
  ],
).enableRLS();

export const collaborationRuns = pgTable(
  'collaboration_runs',
  {
    id: id(),
    grantId: uuid('grant_id')
      .notNull()
      .references(() => collaborationGrants.id, { onDelete: 'cascade' }),
    status: runStatus('status').notNull().default('running'),
    turnsUsed: integer('turns_used').notNull().default(0),
    tokensUsed: integer('tokens_used').notNull().default(0),
    stopReason: text('stop_reason'),
    startedAt: createdAt(),
    endedAt: timestamp('ended_at', { withTimezone: true }),
  },
  (t) => [index('collaboration_runs_grant_idx').on(t.grantId)],
).enableRLS();

export const approvalRequests = pgTable(
  'approval_requests',
  {
    id: id(),
    runId: uuid('run_id')
      .notNull()
      .references(() => collaborationRuns.id, { onDelete: 'cascade' }),
    characterId: uuid('character_id')
      .notNull()
      .references(() => characters.id),
    tool: text('tool').notNull(),
    input: jsonb('input').notNull(),
    status: approvalStatus('status').notNull().default('pending'),
    createdAt: createdAt(),
    decidedAt: timestamp('decided_at', { withTimezone: true }),
  },
  (t) => [index('approval_requests_run_idx').on(t.runId, t.status)],
).enableRLS();

// ---------------------------------------------------------------------------
// Audit and usage
// ---------------------------------------------------------------------------

export const auditLogs = pgTable(
  'audit_logs',
  {
    id: id(),
    actorType: senderType('actor_type').notNull(),
    actorId: uuid('actor_id'),
    action: text('action').notNull(),
    targetType: text('target_type'),
    targetId: uuid('target_id'),
    metadata: jsonb('metadata').notNull().default({}),
    createdAt: createdAt(),
  },
  (t) => [index('audit_logs_target_idx').on(t.targetType, t.targetId, t.createdAt)],
).enableRLS();

export const usageLedger = pgTable(
  'usage_ledger',
  {
    id: id(),
    userId: uuid('user_id')
      .notNull()
      .references(() => users.id, { onDelete: 'cascade' }),
    characterId: uuid('character_id').references(() => characters.id),
    sessionId: uuid('session_id').references(() => sessions.id, { onDelete: 'set null' }),
    model: text('model').notNull(),
    inputTokens: integer('input_tokens').notNull(),
    outputTokens: integer('output_tokens').notNull(),
    cacheReadTokens: integer('cache_read_tokens').notNull().default(0),
    costUsd: numeric('cost_usd', { precision: 12, scale: 6 }).notNull(),
    createdAt: createdAt(),
  },
  (t) => [index('usage_ledger_user_idx').on(t.userId, t.createdAt)],
).enableRLS();
