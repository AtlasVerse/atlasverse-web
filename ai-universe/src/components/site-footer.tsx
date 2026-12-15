import { getTranslations } from 'next-intl/server';

export async function SiteFooter() {
  const t = await getTranslations('footer');

  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-1 px-4 py-8 text-center text-xs text-slate-500 sm:px-6">
        <span className="text-slate-400">{t('company')}</span>
        <span>{t('rights', { year: new Date().getFullYear() })}</span>
      </div>
    </footer>
  );
}
