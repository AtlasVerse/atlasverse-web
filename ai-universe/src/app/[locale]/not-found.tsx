import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <h1 className="text-3xl font-black text-white">{t('title')}</h1>
      <Link href="/" className="mt-6 text-sm text-gold-300 hover:underline">
        {t('back')}
      </Link>
    </div>
  );
}
