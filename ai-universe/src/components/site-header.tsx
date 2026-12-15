import { getLocale, getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import { getCurrentUser } from '@/lib/supabase/server';
import { signOut } from '@/server/auth-actions';
import { LanguageSwitcher } from './language-switcher';

export async function SiteHeader() {
  const t = await getTranslations('nav');
  const tPreview = await getTranslations('preview');
  const locale = await getLocale();
  const user = await getCurrentUser();

  return (
    <header className="border-b border-white/5 bg-space-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-sm font-black tracking-[0.2em] text-white uppercase">
            {/* The product name is English in every language; lang="en" keeps CSS uppercase from turning "i" into Turkish "İ". */}
            <span lang="en">{t('brand')}</span>
          </Link>
          <span className="rounded-full border border-gold-400/30 bg-gold-400/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-gold-300 uppercase">
            {tPreview('badge')}
          </span>
        </div>
        <div className="flex items-center gap-4">
          <nav aria-label={t('primaryLabel')} className="flex items-center gap-4 text-sm text-slate-300">
            <Link href="/" className="hover:text-white">
              {t('home')}
            </Link>
            <Link href="/universe" className="hover:text-white">
              {t('universe')}
            </Link>
            {user && (
              <Link href="/sessions" className="hover:text-white">
                {t('sessions')}
              </Link>
            )}
          </nav>
          {user ? (
            <form action={signOut}>
              <input type="hidden" name="locale" value={locale} />
              <button type="submit" className="text-sm text-slate-300 hover:text-white">
                {t('signOut')}
              </button>
            </form>
          ) : (
            <Link href="/login" className="text-sm font-semibold text-gold-300 hover:text-gold-200">
              {t('signIn')}
            </Link>
          )}
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
