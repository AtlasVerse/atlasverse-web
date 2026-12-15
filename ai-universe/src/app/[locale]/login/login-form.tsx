'use client';

import { useTranslations } from 'next-intl';
import { useActionState, useId } from 'react';
import type { Locale } from '@/i18n/locales';
import { sendMagicLink, type LoginState } from './actions';

const INITIAL: LoginState = { status: 'idle' };

export function LoginForm({ locale, next }: { locale: Locale; next?: string }) {
  const t = useTranslations('auth');
  const [state, action, pending] = useActionState(sendMagicLink, INITIAL);
  const emailId = useId();
  const ageId = useId();
  const statusId = useId();

  if (state.status === 'sent') {
    return (
      <div role="status" className="rounded-2xl border border-gold-400/30 bg-gold-400/10 p-5 text-sm text-slate-100">
        <p className="font-semibold text-white">{t('sentTitle')}</p>
        <p className="mt-2 text-slate-300">{t('sentBody', { email: state.email })}</p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-5" aria-describedby={statusId}>
      <input type="hidden" name="locale" value={locale} />
      {next && <input type="hidden" name="next" value={next} />}
      <div>
        <label htmlFor={emailId} className="block text-sm font-semibold text-white">
          {t('emailLabel')}
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          maxLength={254}
          placeholder={t('emailPlaceholder')}
          className="mt-2 w-full rounded-xl border border-white/10 bg-space-900 px-4 py-3 text-white placeholder:text-slate-500 focus:border-gold-400 focus:outline-none"
        />
      </div>
      <div className="flex items-start gap-3">
        <input id={ageId} name="ageConfirmed" type="checkbox" required className="mt-1 h-4 w-4 accent-amber-400" />
        <label htmlFor={ageId} className="text-sm text-slate-300">
          {t('ageConfirm')}
        </label>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-gold-400 px-5 py-3 text-sm font-bold text-space-950 transition hover:bg-gold-300 disabled:opacity-60"
      >
        {pending ? t('sending') : t('submit')}
      </button>
      <p id={statusId} role="alert" className="min-h-5 text-sm text-red-300">
        {state.status === 'error' ? t(`errors.${state.code}`) : null}
      </p>
      <p className="text-xs text-slate-500">{t('privacyNote')}</p>
    </form>
  );
}
