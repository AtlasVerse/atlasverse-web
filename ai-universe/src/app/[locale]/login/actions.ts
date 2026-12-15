'use server';

import { z } from 'zod';
import { isLocale } from '@/i18n/locales';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { safeNextPath } from '@/server/redirects';
import { getSiteOrigin } from '@/server/site-url';

export type LoginState =
  | { status: 'idle' }
  | { status: 'sent'; email: string }
  | { status: 'error'; code: 'invalid_email' | 'age_required' | 'not_configured' | 'send_failed' };

const formSchema = z.object({
  email: z.email().max(254),
  ageConfirmed: z.literal('on', { error: 'age_required' }),
  locale: z.string().refine(isLocale),
  next: z.string().optional(),
});

/** Sends a one-time sign-in link. New accounts are created on first sign-in. */
export async function sendMagicLink(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const parsed = formSchema.safeParse({
    email: String(formData.get('email') ?? '').trim(),
    ageConfirmed: formData.get('ageConfirmed') ?? undefined,
    locale: formData.get('locale'),
    next: formData.get('next') ?? undefined,
  });
  if (!parsed.success) {
    const ageIssue = parsed.error.issues.some((issue) => issue.path[0] === 'ageConfirmed');
    return { status: 'error', code: ageIssue ? 'age_required' : 'invalid_email' };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) return { status: 'error', code: 'not_configured' };

  const { email, locale } = parsed.data;
  const next = safeNextPath(parsed.data.next, `/${locale}/sessions`);
  const callback = new URL('/api/auth/callback', await getSiteOrigin());
  callback.searchParams.set('next', next);

  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: callback.toString(),
      shouldCreateUser: true,
      // Copied into the new account by the database trigger (migration 0003).
      data: { locale, age_confirmed: 'true' },
    },
  });
  if (error) {
    console.error('[auth] magic link failed', error.status, error.code);
    return { status: 'error', code: 'send_failed' };
  }
  return { status: 'sent', email };
}
