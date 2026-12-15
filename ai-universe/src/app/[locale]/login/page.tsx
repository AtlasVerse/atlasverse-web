import { getTranslations } from 'next-intl/server';
import { redirect } from '@/i18n/navigation';
import { resolveLocale } from '@/i18n/server';
import { getCurrentUser } from '@/lib/supabase/server';
import { safeNextPath } from '@/server/redirects';
import { LoginForm } from './login-form';

interface LoginPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ next?: string; error?: string }>;
}

export default async function LoginPage({ params, searchParams }: LoginPageProps) {
  const locale = await resolveLocale(params);
  const t = await getTranslations('auth');
  const { next, error } = await searchParams;
  const safeNext = next ? safeNextPath(next, '') || undefined : undefined;

  if (await getCurrentUser()) redirect({ href: '/sessions', locale });

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-black text-white">{t('title')}</h1>
      <p className="mt-3 text-slate-300">{t('intro')}</p>
      {error === 'link' && (
        <p role="alert" className="mt-6 rounded-xl border border-red-400/30 bg-red-400/10 p-3 text-sm text-red-200">
          {t('errors.link_invalid')}
        </p>
      )}
      <div className="mt-8">
        <LoginForm locale={locale} next={safeNext} />
      </div>
    </div>
  );
}
