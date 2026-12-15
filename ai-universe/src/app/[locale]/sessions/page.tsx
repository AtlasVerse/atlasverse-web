import { getFormatter, getTranslations } from 'next-intl/server';
import { Link, redirect } from '@/i18n/navigation';
import { resolveLocale } from '@/i18n/server';
import { createSupabaseServerClient, getCurrentUser } from '@/lib/supabase/server';
import { listSessions } from '@/server/sessions';

export default async function SessionsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations('sessions');
  const format = await getFormatter();

  const user = await getCurrentUser();
  const supabase = await createSupabaseServerClient();
  if (!user || !supabase) {
    return redirect({ href: { pathname: '/login', query: { next: `/${locale}/sessions` } }, locale });
  }
  const sessions = await listSessions(supabase);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-black text-white">{t('title')}</h1>
        <Link
          href="/universe"
          className="rounded-xl bg-gold-400 px-4 py-2 text-sm font-bold text-space-950 transition hover:bg-gold-300"
        >
          {t('new')}
        </Link>
      </div>
      {sessions.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-white/5 bg-space-900/60 p-6 text-slate-300">{t('empty')}</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {sessions.map((session) => (
            <li key={session.id}>
              <Link
                href={`/sessions/${session.id}`}
                className="block rounded-2xl border border-white/5 bg-space-900/60 p-4 transition hover:border-gold-400/40"
              >
                <span className="block truncate font-semibold text-white">{session.title ?? t('untitled')}</span>
                <span className="mt-1 block text-xs text-slate-400">
                  {format.dateTime(new Date(session.updated_at), { dateStyle: 'medium', timeStyle: 'short' })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
