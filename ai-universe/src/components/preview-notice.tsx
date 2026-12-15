import { useTranslations } from 'next-intl';

export function PreviewNotice() {
  const t = useTranslations('preview');

  return (
    <p className="rounded-xl border border-gold-400/20 bg-gold-400/5 px-4 py-3 text-xs leading-relaxed text-gold-300/90">
      {t('notice')}
    </p>
  );
}
