import { z } from 'zod';
import { LOCALES } from '@/i18n/locales';

/**
 * Language-independent message envelope.
 *
 * Every message (user to character, character to user, character to character)
 * travels in this shape. `intent` and `payload` carry the meaning in structured
 * form, so characters coordinate the same way whatever language the user speaks.
 * Free text, when present, is always tagged with its language.
 */

export const participantSchema = z.object({
  type: z.enum(['user', 'character', 'system']),
  id: z.string().min(1),
});

export const MESSAGE_INTENTS = [
  'chat', // conversational text for the user
  'delegate_task', // coordinator assigns work to a character
  'share_finding', // a character reports a result
  'ask_opinion', // a character asks another for input
  'request_approval', // pause and ask the user before acting
  'status', // progress or system notice
] as const;

export const messageEnvelopeSchema = z.object({
  id: z.uuid(),
  sessionId: z.uuid(),
  /** Links a reply or task result to the message that caused it. */
  correlationId: z.uuid().optional(),
  from: participantSchema,
  /** Empty array means everyone in the session. */
  to: z.array(participantSchema),
  intent: z.enum(MESSAGE_INTENTS),
  payload: z.record(z.string(), z.unknown()).default({}),
  content: z
    .object({
      text: z.string().max(32_000),
      lang: z.enum(LOCALES),
    })
    .optional(),
  modality: z.enum(['text', 'voice']),
  createdAt: z.iso.datetime(),
});

export type Participant = z.infer<typeof participantSchema>;
export type MessageIntent = (typeof MESSAGE_INTENTS)[number];
export type MessageEnvelope = z.infer<typeof messageEnvelopeSchema>;
