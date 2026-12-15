import { getTranslations } from 'next-intl/server';
import { CharacterAvatar } from '@/components/character-avatar';
import { PreviewNotice } from '@/components/preview-notice';
import { getCoordinator, toCharacterCard } from '@/core/characters/registry';
import { Link } from '@/i18n/navigation';
import { resolveLocale } from '@/i18n/server';

const STEPS = ['welcome', 'choose', 'collaborate'] as const;
const PILLARS = ['multilingual', 'memory', 'autonomy'] as const;

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const t = await getTranslations('home');
  const albios = toCharacterCard(getCoordinator(), locale);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <section className="grid items-center gap-10 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-gold-400 uppercase">{t('eyebrow')}</p>
          <h1 className="mt-4 text-4xl leading-tight font-black text-white md:text-5xl">{t('headline')}</h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">{t('intro')}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/universe"
              className="rounded-xl bg-gold-400 px-5 py-3 text-sm font-bold text-space-950 shadow-lg shadow-gold-500/20 transition hover:bg-gold-300"
            >
              {t('ctaPrimary')}
            </Link>
            <a
              href="#how"
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
            >
              {t('ctaSecondary')}
            </a>
          </div>
        </div>

        <figure className="rounded-3xl border border-gold-400/20 bg-space-900/80 p-6 shadow-2xl shadow-black/40">
          <div className="flex items-center gap-4">
            <CharacterAvatar name={albios.name} accentColor={albios.accentColor} size="lg" />
            <div>
              <div className="text-xl font-black tracking-widest text-white">{albios.name}</div>
              <div className="text-sm text-gold-300">{albios.title}</div>
            </div>
          </div>
          <figcaption className="sr-only">{t('albiosSays')}</figcaption>
          <blockquote className="mt-6 rounded-2xl rounded-tl-sm bg-white/5 p-5 text-[15px] leading-relaxed text-slate-200">
            {albios.greeting}
          </blockquote>
          <div className="mt-5">
            <PreviewNotice />
          </div>
        </figure>
      </section>

      <section id="how" aria-labelledby="how-title" className="scroll-mt-20 py-12">
        <h2 id="how-title" className="text-2xl font-bold text-white">
          {t('howTitle')}
        </h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <li key={step} className="rounded-2xl border border-white/5 bg-space-900/60 p-5">
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold-400/15 text-sm font-bold text-gold-300"
              >
                {index + 1}
              </span>
              <h3 className="mt-3 font-semibold text-white">{t(`steps.${step}.title`)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{t(`steps.${step}.body`)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="pillars-title" className="py-12">
        <h2 id="pillars-title" className="text-2xl font-bold text-white">
          {t('pillarsTitle')}
        </h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <li key={pillar} className="rounded-2xl border border-white/5 bg-space-900/60 p-5">
              <h3 className="font-semibold text-white">{t(`pillars.${pillar}.title`)}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-400">{t(`pillars.${pillar}.body`)}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
