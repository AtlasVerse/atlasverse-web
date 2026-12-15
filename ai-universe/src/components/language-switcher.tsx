'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';
import { usePathname, useRouter } from '@/i18n/navigation';
import { LOCALE_META, LOCALES } from '@/i18n/locales';

export function LanguageSwitcher() {
  const t = useTranslations('languageSwitcher');
  const activeLocale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  return (
    <div role="group" aria-label={t('label')} className="flex rounded-full border border-white/10 bg-white/5 p-0.5 text-xs">
      {LOCALES.map((code) => {
        const isActive = code === activeLocale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={isActive}
            disabled={isPending}
            onClick={() => startTransition(() => router.replace(pathname, { locale: code }))}
            className={`rounded-full px-3 py-1 font-semibold transition ${
              isActive ? 'bg-gold-400 text-space-950' : 'text-slate-300 hover:text-white'
            }`}
          >
            {LOCALE_META[code].nativeName}
          </button>
        );
      })}
    </div>
  );
}
