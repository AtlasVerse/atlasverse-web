import type { Locale } from '@/i18n/locales';
import type { TokenUsage } from './pricing';

/**
 * Provider-neutral contract between the orchestrator and a language model.
 * The orchestrator and character runtime depend only on these types, so the
 * model provider can be replaced without touching them.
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
  | { type: 'done'; model: string; usage: TokenUsage; truncated: boolean }
  /** Model declined; the UI shows a localized message chosen by `code`. */
  | { type: 'declined'; code: 'safety' };

export interface LanguageModelProvider {
  streamCharacterReply(request: CharacterReplyRequest): AsyncIterable<CharacterReplyEvent>;
}
