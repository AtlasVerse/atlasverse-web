import type { ChatTurn } from '@/core/llm/provider';

export interface StoredMessage {
  sender_type: 'user' | 'character' | 'system';
  content_text: string | null;
}

/** Most recent turns sent to the model; older context arrives with summaries in a later phase. */
export const MAX_HISTORY_TURNS = 40;

/**
 * Converts stored messages (oldest first) into model turns:
 * - system notices and empty messages are skipped,
 * - consecutive messages from the same side are merged,
 * - the conversation must start with a user turn, so leading character
 *   messages (for example ALBIOS's greeting) are dropped.
 */
export function toModelHistory(messages: readonly StoredMessage[], maxTurns = MAX_HISTORY_TURNS): ChatTurn[] {
  const turns: ChatTurn[] = [];
  for (const message of messages) {
    const text = message.content_text?.trim();
    if (!text || message.sender_type === 'system') continue;
    const role = message.sender_type === 'user' ? 'user' : 'assistant';
    const last = turns.at(-1);
    if (last && last.role === role) last.text = `${last.text}\n\n${text}`;
    else turns.push({ role, text });
  }

  const recent = turns.slice(-maxTurns);
  while (recent.length > 0 && recent[0]?.role !== 'user') recent.shift();
  return recent;
}
