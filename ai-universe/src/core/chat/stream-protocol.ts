/**
 * Wire format between the chat API and the browser: one JSON object per line
 * (NDJSON). Error codes are i18n keys under `session.errors.*`, so the browser
 * shows them in the user's language.
 */

export const CHAT_ERROR_CODES = [
  'unauthorized',
  'not_found',
  'invalid_input',
  'rate_limited',
  'not_configured',
  'declined',
  'unknown',
] as const;

export type ChatErrorCode = (typeof CHAT_ERROR_CODES)[number];

export type ChatStreamEvent =
  | { type: 'delta'; text: string }
  | { type: 'done'; messageId: string; truncated: boolean }
  | { type: 'error'; code: ChatErrorCode };

export function encodeChatEvent(event: ChatStreamEvent): string {
  return `${JSON.stringify(event)}\n`;
}

function isChatErrorCode(value: unknown): value is ChatErrorCode {
  return typeof value === 'string' && (CHAT_ERROR_CODES as readonly string[]).includes(value);
}

/** Parses one line; unknown or malformed lines become an `unknown` error rather than crashing the UI. */
export function decodeChatEvent(line: string): ChatStreamEvent {
  try {
    const value = JSON.parse(line) as Record<string, unknown>;
    if (value.type === 'delta' && typeof value.text === 'string') return { type: 'delta', text: value.text };
    if (value.type === 'done' && typeof value.messageId === 'string') {
      return { type: 'done', messageId: value.messageId, truncated: value.truncated === true };
    }
    if (value.type === 'error' && isChatErrorCode(value.code)) return { type: 'error', code: value.code };
  } catch {
    // fall through
  }
  return { type: 'error', code: 'unknown' };
}

/** Splits a growing text buffer into complete lines; returns the unfinished remainder. */
export function splitLines(buffer: string): { lines: string[]; rest: string } {
  const parts = buffer.split('\n');
  const rest = parts.pop() ?? '';
  return { lines: parts.filter((line) => line.trim().length > 0), rest };
}
