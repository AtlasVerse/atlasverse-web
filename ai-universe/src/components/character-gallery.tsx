'use client';

import { useLocale, useTranslations } from 'next-intl';
import { type ReactNode, useActionState, useState } from 'react';
import type { CharacterCard } from '@/core/characters/registry';
import { startSession, type StartSessionState } from '@/server/session-actions';
import { CharacterAvatar } from './character-avatar';

interface CharacterGalleryProps {
  coordinator: CharacterCard;
  specialists: CharacterCard[];
}

export function CharacterGallery({ coordinator, specialists }: CharacterGalleryProps) {
  const t = useTranslations('universe');
  const locale = useLocale();
  const [invited, setInvited] = useState<ReadonlySet<string>>(new Set());
  const [startState, startAction, starting] = useActionState<StartSessionState, FormData>(startSession, {
    status: 'idle',
  });

  const toggle = (slug: string) => {
    setInvited((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  return (
    <>
      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        <li className="md:col-span-2 lg:col-span-3">
          <CharacterTile character={coordinator} roleLabel={t('roles.coordinator')} expertiseLabel={t('expertiseLabel')}>
            <span className="text-xs font-semibold text-gold-300">{t('alwaysPresent')}</span>
          </CharacterTile>
        </li>
        {specialists.map((character) => {
          const isInvited = invited.has(character.slug);
          return (
            <li key={character.slug}>
              <CharacterTile
                character={character}
                roleLabel={t('roles.specialist')}
                expertiseLabel={t('expertiseLabel')}
                highlighted={isInvited}
              >
                <button
                  type="button"
                  aria-pressed={isInvited}
                  aria-label={t(isInvited ? 'removeAria' : 'inviteAria', { name: character.name })}
                  onClick={() => toggle(character.slug)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                    isInvited
                      ? 'bg-gold-400 text-space-950 hover:bg-gold-300'
                      : 'border border-white/15 text-slate-200 hover:border-gold-400/60 hover:text-white'
                  }`}
                >
                  {isInvited ? t('invited') : t('invite')}
                </button>
              </CharacterTile>
            </li>
          );
        })}
      </ul>

      <form
        action={startAction}
        className="sticky bottom-4 mt-10 rounded-2xl border border-white/10 bg-space-900/95 p-4 shadow-2xl shadow-black/50 backdrop-blur"
      >
        <input type="hidden" name="locale" value={locale} />
        {[...invited].map((slug) => (
          <input key={slug} type="hidden" name="specialist" value={slug} />
        ))}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm font-semibold text-white">
            {t('selection', { count: invited.size })}
          </p>
          <button
            type="submit"
            disabled={starting}
            className="rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-bold text-space-950 transition hover:bg-gold-300 disabled:opacity-60"
          >
            {starting ? t('starting') : t('start')}
          </button>
        </div>
        {startState.status === 'error' && (
          <p role="alert" className="mt-3 text-sm text-red-300">
            {t(`startErrors.${startState.code}`)}
          </p>
        )}
      </form>
    </>
  );
}

interface CharacterTileProps {
  character: CharacterCard;
  roleLabel: string;
  expertiseLabel: string;
  highlighted?: boolean;
  children: ReactNode;
}

function CharacterTile({ character, roleLabel, expertiseLabel, highlighted = false, children }: CharacterTileProps) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl border p-5 transition ${
        highlighted ? 'border-gold-400/60 bg-space-800/80' : 'border-white/5 bg-space-900/60'
      }`}
    >
      <div className="flex items-start gap-4">
        <CharacterAvatar name={character.name} accentColor={character.accentColor} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-black tracking-widest text-white">{character.name}</h2>
            <span className="rounded-full bg-white/5 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              {roleLabel}
            </span>
          </div>
          <p className="text-sm text-slate-300">{character.title}</p>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-slate-400">{character.tagline}</p>
      <ul aria-label={expertiseLabel} className="mt-4 flex flex-wrap gap-1.5">
        {character.expertise.map((item) => (
          <li key={item} className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-slate-300">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex justify-end pt-5">{children}</div>
    </article>
  );
}
