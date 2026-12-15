import { describe, expect, it } from 'vitest';
import { toModelHistory } from '@/core/chat/history';
import { decodeChatEvent, encodeChatEvent, splitLines } from '@/core/chat/stream-protocol';
import { deriveTitle } from '@/core/chat/title';
import { estimateCostUsd } from '@/core/llm/pricing';
import { localeFromPath, safeNextPath } from '@/server/redirects';

describe('toModelHistory', () => {
  it('drops leading character turns, skips system messages and merges consecutive turns', () => {
    const history = toModelHistory([
      { sender_type: 'character', content_text: 'Welcome' },
      { sender_type: 'user', content_text: 'Hi' },
      { sender_type: 'system', content_text: 'joined' },
      { sender_type: 'user', content_text: 'Are you there?' },
      { sender_type: 'character', content_text: 'Yes' },
      { sender_type: 'character', content_text: '  ' },
    ]);
    expect(history).toEqual([
      { role: 'user', text: 'Hi\n\nAre you there?' },
      { role: 'assistant', text: 'Yes' },
    ]);
  });

  it('keeps only the most recent turns and still starts with the user', () => {
    const messages = Array.from({ length: 10 }, (_, i) => ({
      sender_type: i % 2 === 0 ? ('user' as const) : ('character' as const),
      content_text: `m${i}`,
    }));
    const history = toModelHistory(messages, 3);
    expect(history[0]?.role).toBe('user');
    expect(history.map((t) => t.text)).toEqual(['m8', 'm9']);
  });
});

describe('chat stream protocol', () => {
  it('round-trips events', () => {
    for (const event of [
      { type: 'delta', text: 'Merhaba\n"dünya"' },
      { type: 'done', messageId: 'abc', truncated: false },
      { type: 'error', code: 'rate_limited' },
    ] as const) {
      expect(decodeChatEvent(encodeChatEvent(event).trim())).toEqual(event);
    }
  });

  it('turns malformed or unknown lines into an unknown error', () => {
    expect(decodeChatEvent('{oops')).toEqual({ type: 'error', code: 'unknown' });
    expect(decodeChatEvent('{"type":"error","code":"hacked"}')).toEqual({ type: 'error', code: 'unknown' });
  });

  it('splits a buffer into complete lines', () => {
    expect(splitLines('a\nb\n\nc')).toEqual({ lines: ['a', 'b'], rest: 'c' });
  });
});

describe('safeNextPath', () => {
  it('accepts same-site paths', () => {
    expect(safeNextPath('/en/sessions', '/')).toBe('/en/sessions');
  });

  it.each(['https://evil.example', '//evil.example', '/\\evil.example', 'sessions', '/a\nb', 42, null])(
    'rejects %s',
    (value) => {
      expect(safeNextPath(value, '/fallback')).toBe('/fallback');
    },
  );

  it('reads the locale from a path', () => {
    expect(localeFromPath('/en/sessions')).toBe('en');
    expect(localeFromPath('/xx/sessions')).toBe('tr');
  });
});

describe('deriveTitle and pricing', () => {
  it('shortens long messages to one line', () => {
    expect(deriveTitle('  Merhaba\n  ALBIOS  ')).toBe('Merhaba ALBIOS');
    const title = deriveTitle('x'.repeat(100), 20);
    expect(title).toHaveLength(20);
    expect(title.endsWith('…')).toBe(true);
  });

  it('estimates cost per million tokens and records unknown models at zero', () => {
    const usage = { inputTokens: 1_000_000, outputTokens: 1_000_000, cacheReadTokens: 0, cacheWriteTokens: 0 };
    expect(estimateCostUsd('claude-opus-5-5', usage)).toBe(24);
    expect(estimateCostUsd('unknown-model', usage)).toBe(0);
  });
});
