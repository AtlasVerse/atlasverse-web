import type { Locale } from '@/i18n/locales';

/**
 * Provider-neutral contract between the orchestrator and a language model.
 * Phase 2 adds the Anthropic implementation behind this interface; the
 * orchestrator and character runtime depend only on these types.
 */

export type ModelTier = 'primary' | 'fast';

export interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface CharacterReplyRequest {
  modelTier: ModelTier;
  systemPrompt: string;
  history: ChatTurn[];
  locale: Locale;
  /** Hard cap enforced by the orchestrator's budget. */
  maxOutputTokens: number;
  signal?: AbortSignal;
}

export type CharacterReplyEvent =
  | { type: 'text_delta'; text: string }
  | { type: 'tool_call'; name: string; input: unknown }
  | { type: 'done'; usage: { inputTokens: number; outputTokens: number } }
  /** Model declined; the UI shows a localized message chosen by `code`. */
  | { type: 'declined'; code: 'safety' | 'unknown' };

export interface LanguageModelProvider {
  streamCharacterReply(request: CharacterReplyRequest): AsyncIterable<CharacterReplyEvent>;
}
