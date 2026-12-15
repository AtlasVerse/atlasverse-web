'use client';

import { useTranslations } from 'next-intl';
import { type FormEvent, type KeyboardEvent, useEffect, useId, useRef, useState } from 'react';
import { CharacterAvatar } from '@/components/character-avatar';
import type { CharacterCard } from '@/core/characters/registry';
import { decodeChatEvent, splitLines, type ChatErrorCode } from '@/core/chat/stream-protocol';

export interface ChatMessage {
  id: string;
  /** "user" or the character's slug. */
  author: string;
  text: string;
}

interface ChatPanelProps {
  sessionId: string;
  participants: CharacterCard[];
  initialMessages: ChatMessage[];
  maxLength: number;
  readOnly: boolean;
}

const PENDING_ID = 'pending-reply';

export function ChatPanel({ sessionId, participants, initialMessages, maxLength, readOnly }: ChatPanelProps) {
  const t = useTranslations('session');
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ChatErrorCode | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputId = useId();

  const coordinator = participants.find((p) => p.role === 'coordinator') ?? participants[0];
  const specialists = participants.filter((p) => p.role === 'specialist');
  const bySlug = new Map(participants.map((p) => [p.slug, p]));

  useEffect(() => () => abortRef.current?.abort(), []);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages]);

  async function send() {
    const text = draft.trim();
    if (!text || busy || !coordinator) return;
    setBusy(true);
    setError(null);
    setDraft('');
    setMessages((current) => [
      ...current,
      { id: `local-${Date.now()}`, author: 'user', text },
      { id: PENDING_ID, author: coordinator.slug, text: '' },
    ]);

    const controller = new AbortController();
    abortRef.current = controller;
    let failure: ChatErrorCode | null = null;
    let finalId: string | null = null;

    try {
      const response = await fetch(`/api/sessions/${sessionId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
        signal: controller.signal,
      });
      if (!response.body) throw new Error('empty response');
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let buffer = '';
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const { lines, rest } = splitLines(buffer + value);
        buffer = rest;
        for (const line of lines) {
          const event = decodeChatEvent(line);
          if (event.type === 'delta') {
            setMessages((current) =>
              current.map((m) => (m.id === PENDING_ID ? { ...m, text: m.text + event.text } : m)),
            );
          } else if (event.type === 'done') {
            finalId = event.messageId;
          } else {
            failure = event.code;
          }
        }
      }
      if (!finalId && !failure) failure = 'unknown';
    } catch {
      if (!controller.signal.aborted) failure = 'unknown';
    } finally {
      abortRef.current = null;
    }

    setMessages((current) =>
      current.flatMap((m) => {
        if (m.id !== PENDING_ID) return [m];
        if (finalId) return [{ ...m, id: finalId }];
        return m.text ? [{ ...m, id: `partial-${Date.now()}` }] : [];
      }),
    );
    if (failure) {
      setError(failure);
      // A rejected message is restored so the user can retry it.
      if (failure !== 'declined') setDraft((current) => current || text);
    }
    setBusy(false);
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    void send();
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      void send();
    }
  }

  return (
    <div className="mt-4 flex flex-col">
      <ul aria-label={t('participantsLabel')} className="flex flex-wrap gap-2">
        {participants.map((p) => (
          <li
            key={p.slug}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-space-900/70 py-1 pr-3 pl-1"
          >
            <CharacterAvatar name={p.name} accentColor={p.accentColor} size="sm" />
            <span className="text-xs font-semibold text-white">{p.name}</span>
          </li>
        ))}
      </ul>
      {specialists.length > 0 && <p className="mt-3 text-xs text-slate-400">{t('specialistsLater')}</p>}

      <ol aria-label={t('messagesLabel')} aria-live="polite" className="mt-6 space-y-4">
        {coordinator && (
          <MessageBubble author={coordinator} text={coordinator.greeting} />
        )}
        {messages.map((message) =>
          message.author === 'user' ? (
            <li key={message.id} className="flex justify-end">
              <p className="max-w-[85%] rounded-2xl rounded-tr-sm bg-gold-400/15 px-4 py-3 text-[15px] whitespace-pre-wrap text-slate-100">
                <span className="sr-only">{t('you')}: </span>
                {message.text}
              </p>
            </li>
          ) : (
            <MessageBubble
              key={message.id}
              author={bySlug.get(message.author) ?? coordinator}
              text={message.text}
              typingLabel={message.id === PENDING_ID && !message.text ? t('thinking') : undefined}
            />
          ),
        )}
      </ol>
      <div ref={endRef} />

      {error && (
        <p role="alert" className="mt-4 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">
          {t(`errors.${error}`)}
        </p>
      )}

      {readOnly ? (
        <p className="mt-6 text-sm text-slate-400">{t('archived')}</p>
      ) : (
        <form onSubmit={onSubmit} className="sticky bottom-4 mt-6 rounded-2xl border border-white/10 bg-space-900/95 p-3 backdrop-blur">
          <label htmlFor={inputId} className="sr-only">
            {t('inputLabel')}
          </label>
          <textarea
            id={inputId}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
            maxLength={maxLength}
            rows={2}
            placeholder={t('inputPlaceholder', { name: coordinator?.name ?? '' })}
            className="w-full resize-none bg-transparent px-2 py-1 text-[15px] text-white placeholder:text-slate-500 focus:outline-none"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs text-slate-500">{t('inputHint')}</span>
            <button
              type="submit"
              disabled={busy || draft.trim().length === 0}
              className="rounded-xl bg-gold-400 px-4 py-2 text-sm font-bold text-space-950 transition hover:bg-gold-300 disabled:opacity-50"
            >
              {busy ? t('sending') : t('send')}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function MessageBubble({
  author,
  text,
  typingLabel,
}: {
  author: CharacterCard | undefined;
  text: string;
  typingLabel?: string;
}) {
  if (!author) return null;
  return (
    <li className="flex items-start gap-3">
      <CharacterAvatar name={author.name} accentColor={author.accentColor} size="sm" />
      <div className="max-w-[85%] min-w-0">
        <p className="text-xs font-bold tracking-widest text-slate-300">{author.name}</p>
        <p className="mt-1 rounded-2xl rounded-tl-sm bg-white/5 px-4 py-3 text-[15px] leading-relaxed whitespace-pre-wrap text-slate-100">
          {typingLabel ? <span className="animate-pulse text-slate-400">{typingLabel}</span> : text}
        </p>
      </div>
    </li>
  );
}
