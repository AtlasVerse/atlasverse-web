import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { getCoordinator } from '@/core/characters/registry';
import { buildSystemPrompt } from '@/core/characters/prompt-builder';
import { toModelHistory } from '@/core/chat/history';
import { deriveTitle } from '@/core/chat/title';
import { encodeChatEvent, type ChatErrorCode, type ChatStreamEvent } from '@/core/chat/stream-protocol';
import { getLanguageModelProvider } from '@/core/llm';
import { estimateCostUsd } from '@/core/llm/pricing';
import { isLocale } from '@/i18n/locales';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import { createSupabaseServerClient, getCurrentUser } from '@/lib/supabase/server';
import {
  countUserMessagesSince,
  getParticipants,
  getRecentMessages,
  getSession,
  MAX_MESSAGE_LENGTH,
  RATE_LIMIT_PER_DAY,
  RATE_LIMIT_PER_MINUTE,
} from '@/server/sessions';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_OUTPUT_TOKENS = 2048;

const bodySchema = z.object({ text: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH) });

const ERROR_STATUS: Record<ChatErrorCode, number> = {
  unauthorized: 401,
  not_found: 404,
  invalid_input: 400,
  rate_limited: 429,
  not_configured: 503,
  declined: 200,
  unknown: 500,
};

function errorResponse(code: ChatErrorCode): NextResponse {
  return new NextResponse(encodeChatEvent({ type: 'error', code }), {
    status: ERROR_STATUS[code],
    headers: { 'Content-Type': 'application/x-ndjson; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}

/**
 * Sends the user's message to the session and streams ALBIOS's reply as NDJSON.
 *
 * The user's message is written with the user's own client (RLS checks that
 * the session is theirs). The reply and its usage record are written with the
 * server key after ownership has been verified, so users cannot forge what a
 * character said or alter their usage.
 */
export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: sessionId } = await params;
  if (!z.uuid().safeParse(sessionId).success) return errorResponse('not_found');

  const user = await getCurrentUser();
  if (!user) return errorResponse('unauthorized');

  const supabase = await createSupabaseServerClient();
  const admin = createSupabaseAdminClient();
  const provider = getLanguageModelProvider();
  if (!supabase || !admin || !provider) return errorResponse('not_configured');

  const parsed = bodySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return errorResponse('invalid_input');
  const { text } = parsed.data;

  try {
    const session = await getSession(supabase, sessionId);
    if (!session || session.status !== 'active' || !isLocale(session.locale)) return errorResponse('not_found');
    const locale = session.locale;

    const now = Date.now();
    const [lastMinute, lastDay] = await Promise.all([
      countUserMessagesSince(supabase, user.id, new Date(now - 60_000)),
      countUserMessagesSince(supabase, user.id, new Date(now - 86_400_000)),
    ]);
    if (lastMinute >= RATE_LIMIT_PER_MINUTE || lastDay >= RATE_LIMIT_PER_DAY) return errorResponse('rate_limited');

    const participants = await getParticipants(supabase, sessionId);
    const coordinator = getCoordinator();
    const coordinatorParticipant = participants.find((p) => p.definition.slug === coordinator.slug);
    if (!coordinatorParticipant) return errorResponse('not_found');

    const { error: insertError } = await supabase.from('messages').insert({
      session_id: sessionId,
      sender_type: 'user',
      sender_id: user.id,
      recipient_ids: [coordinatorParticipant.characterId],
      intent: 'chat',
      content_text: text,
      content_locale: locale,
      modality: 'text',
    });
    if (insertError) throw new Error(`user message insert failed: ${insertError.message}`);
    if (!session.title) await supabase.from('sessions').update({ title: deriveTitle(text) }).eq('id', sessionId);

    const history = toModelHistory(await getRecentMessages(supabase, sessionId));
    const systemPrompt = buildSystemPrompt(coordinator, {
      userLocale: locale,
      otherParticipants: participants
        .filter((p) => p.definition.role !== 'coordinator')
        .map((p) => p.definition.i18n[locale].name),
    });

    const encoder = new TextEncoder();
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        const send = (event: ChatStreamEvent) => controller.enqueue(encoder.encode(encodeChatEvent(event)));
        let reply = '';
        try {
          for await (const event of provider.streamCharacterReply({
            modelTier: coordinator.modelTier,
            systemPrompt,
            history,
            locale,
            maxOutputTokens: MAX_OUTPUT_TOKENS,
            signal: request.signal,
          })) {
            if (event.type === 'text_delta') {
              reply += event.text;
              send({ type: 'delta', text: event.text });
            } else if (event.type === 'declined') {
              send({ type: 'error', code: 'declined' });
            } else {
              const { data: saved, error } = await admin
                .from('messages')
                .insert({
                  session_id: sessionId,
                  sender_type: 'character',
                  sender_id: coordinatorParticipant.characterId,
                  recipient_ids: [],
                  intent: 'chat',
                  payload: { model: event.model, truncated: event.truncated },
                  content_text: reply,
                  content_locale: locale,
                  modality: 'text',
                  input_tokens: event.usage.inputTokens,
                  output_tokens: event.usage.outputTokens,
                })
                .select('id')
                .single();
              if (error || !saved) throw new Error(`reply insert failed: ${error?.message}`);

              await Promise.all([
                admin.from('usage_ledger').insert({
                  user_id: user.id,
                  character_id: coordinatorParticipant.characterId,
                  session_id: sessionId,
                  model: event.model,
                  input_tokens: event.usage.inputTokens,
                  output_tokens: event.usage.outputTokens,
                  cache_read_tokens: event.usage.cacheReadTokens,
                  cost_usd: estimateCostUsd(event.model, event.usage).toFixed(6),
                }),
                admin.from('sessions').update({ updated_at: new Date().toISOString() }).eq('id', sessionId),
              ]);
              send({ type: 'done', messageId: String(saved.id), truncated: event.truncated });
            }
          }
        } catch (error) {
          if (!request.signal.aborted) {
            console.error('[chat] reply failed', error instanceof Error ? error.message : error);
            send({ type: 'error', code: 'unknown' });
          }
        } finally {
          controller.close();
        }
      },
    });

    return new NextResponse(stream, {
      headers: {
        'Content-Type': 'application/x-ndjson; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Accel-Buffering': 'no',
      },
    });
  } catch (error) {
    console.error('[chat] request failed', error instanceof Error ? error.message : error);
    return errorResponse('unknown');
  }
}
