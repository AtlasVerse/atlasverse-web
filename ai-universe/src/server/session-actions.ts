'use server';

import { getCharacter } from '@/core/characters/registry';
import { redirect } from '@/i18n/navigation';
import { DEFAULT_LOCALE, isLocale } from '@/i18n/locales';
import { createSupabaseServerClient, getCurrentUser } from '@/lib/supabase/server';
import { createSession } from './sessions';

export type StartSessionState = { status: 'idle' } | { status: 'error'; code: 'not_configured' | 'failed' };

const MAX_SPECIALISTS = 4;

/** Starts a session with ALBIOS and the specialists the user invited. */
export async function startSession(_previous: StartSessionState, formData: FormData): Promise<StartSessionState> {
  const rawLocale = formData.get('locale');
  const locale = typeof rawLocale === 'string' && isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  // Only known, active specialists; anything else in the form is ignored.
  const specialistSlugs = [
    ...new Set(
      formData
        .getAll('specialist')
        .filter((value): value is string => typeof value === 'string')
        .filter((slug) => {
          const character = getCharacter(slug);
          return character?.role === 'specialist' && character.status === 'active';
        }),
    ),
  ].slice(0, MAX_SPECIALISTS);

  const user = await getCurrentUser();
  if (!user) {
    return redirect({ href: { pathname: '/login', query: { next: `/${locale}/universe` } }, locale });
  }
  const supabase = await createSupabaseServerClient();
  if (!supabase) return { status: 'error', code: 'not_configured' };

  let sessionId: string;
  try {
    sessionId = await createSession(supabase, { userId: user.id, locale, specialistSlugs });
  } catch (error) {
    console.error('[sessions] start failed', error instanceof Error ? error.message : error);
    return { status: 'error', code: 'failed' };
  }
  return redirect({ href: `/sessions/${sessionId}`, locale });
}
