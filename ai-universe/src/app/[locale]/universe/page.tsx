import { getTranslations } from 'next-intl/server';
import { CharacterGallery } from '@/components/character-gallery';
import { listCharacters, toCharacterCard } from '@/core/characters/registry';
import { resolveLocale } from '@/i18n/server';

export default async function UniversePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations('universe');

  // Only the localized, user-facing fields reach the browser; personas, tools
  // and policies stay on the server.
  const cards = listCharacters().map((character) => toCharacterCard(character, locale));
  const coordinator = cards.find((card) => card.role === 'coordinator');
  const specialists = cards.filter((card) => card.role === 'specialist');

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-black text-white">{t('title')}</h1>
      <p className="mt-3 max-w-2xl text-slate-300">{t('intro')}</p>
      {coordinator && <CharacterGallery coordinator={coordinator} specialists={specialists} />}
    </div>
  );
}
