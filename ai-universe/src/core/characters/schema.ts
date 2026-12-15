import { z } from 'zod';
import { LOCALES } from '@/i18n/locales';

const localeEnum = z.enum(LOCALES);

/** Text shown to users. Every supported locale is required (z.record over an enum is exhaustive). */
export const characterLocalizationSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  tagline: z.string().min(1),
  greeting: z.string().min(1),
  expertise: z.array(z.string().min(1)).min(1),
});

export const characterDefinitionSchema = z.object({
  /** Stable identifier, used in URLs, @mentions and the database. */
  slug: z.string().regex(/^[a-z][a-z0-9-]{1,31}$/),
  version: z.number().int().positive(),
  role: z.enum(['coordinator', 'specialist']),
  status: z.enum(['active', 'draft', 'retired']),
  /** Hex colour used for the character's avatar and accents. */
  accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),

  /**
   * Identity for the model. Written once, in English, so every language shares
   * one canonical definition; the reply language is injected at runtime.
   */
  persona: z.object({
    identity: z.string().min(20),
    personality: z.array(z.string().min(1)).min(1),
    boundaries: z.array(z.string().min(1)),
  }),

  /** Which configured model tier serves this character (see core/llm/provider.ts). */
  modelTier: z.enum(['primary', 'fast']),
  /** Tool names this character may call. Conversation content can never add to this list. */
  tools: z.array(z.string().regex(/^[a-z_]+$/)),

  memoryPolicy: z.object({
    /** private: only this character reads it. coordinator: ALBIOS may also read it. */
    visibility: z.enum(['private', 'coordinator']),
    /** Days before memories expire; null keeps them until the user deletes them. */
    retentionDays: z.number().int().positive().nullable(),
    /** Ask the user before the first memory is stored. */
    requiresConsent: z.boolean(),
  }),

  autonomy: z.object({
    /** May start an autonomous collaboration (only under a user-issued grant). */
    canInitiate: z.boolean(),
    /** May receive delegated tasks from another character. */
    acceptsDelegation: z.boolean(),
  }),

  /** Voice per locale; null until a speech provider voice is assigned. */
  voices: z.record(localeEnum, z.object({ voiceId: z.string().min(1) }).nullable()),

  i18n: z.record(localeEnum, characterLocalizationSchema),
});

export type CharacterDefinition = z.infer<typeof characterDefinitionSchema>;
export type CharacterLocalization = z.infer<typeof characterLocalizationSchema>;
