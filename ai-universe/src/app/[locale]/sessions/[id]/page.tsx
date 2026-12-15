import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { z } from 'zod';
import { toCharacterCard } from '@/core/characters/registry';
import { redirect } from '@/i18n/navigation';
import { resolveLocale } from '@/i18n/server';
import { createSupabaseServerClient, getCurrentUser } from '@/lib/supabase/server';
import { getParticipants, getRecentMessages, getSession, MAX_MESSAGE_LENGTH } from '@/server/sessions';
import { ChatPanel, type ChatMessage } from './chat-panel';

interface SessionPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export default async function SessionPage({ params }: SessionPageProps) {
  const locale = await resolveLocale(params);
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();

  const user = await getCurrentUser();
  const supabase = await createSupabaseServerClient();
  if (!user || !supabase) {
    return redirect({ href: { pathname: '/login', query: { next: `/${locale}/sessions/${id}` } }, locale });
  }

  const session = await getSession(supabase, id);
  if (!session) notFound();
  const [participants, messages] = await Promise.all([getParticipants(supabase, id), getRecentMessages(supabase, id)]);
  const t = await getTranslations('session');

  const slugById = new Map(participants.map((p) => [p.characterId, p.definition.slug]));
  const cards = participants.map((p) => toCharacterCard(p.definition, locale));
  const initialMessages: ChatMessage[] = messages
    .filter((m) => m.sender_type !== 'system' && m.content_text)
    .map((m) => ({
      id: m.id,
      author: m.sender_type === 'user' ? 'user' : (slugById.get(m.sender_id ?? '') ?? 'albios'),
      text: m.content_text ?? '',
    }));

  return (
    <div className="mx-auto flex max-w-3xl flex-col px-4 py-8 sm:px-6">
      <h1 className="truncate text-2xl font-black text-white">{session.title ?? t('untitled')}</h1>
      <ChatPanel
        sessionId={id}
        participants={cards}
        initialMessages={initialMessages}
        maxLength={MAX_MESSAGE_LENGTH}
        readOnly={session.status !== 'active'}
      />
    </div>
  );
}
