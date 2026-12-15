import { randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { messageEnvelopeSchema } from '@/core/messaging/envelope';
import { evaluateAutonomousStep, type CollaborationGrant } from '@/core/orchestrator/policies';
import { extractMentions, resolveRecipients } from '@/core/orchestrator/routing';

describe('message routing', () => {
  const participants = ['albios', 'nova', 'lyra'];

  it('sends unaddressed messages to the coordinator', () => {
    expect(resolveRecipients({ text: 'Merhaba!', sessionParticipants: participants, coordinatorSlug: 'albios' })).toEqual({
      recipients: ['albios'],
      unknownMentions: [],
      addressedDirectly: false,
    });
  });

  it('sends @mentioned messages to those characters', () => {
    const result = resolveRecipients({
      text: '@Nova ve @lyra, bu fikir hakkında ne düşünüyorsunuz?',
      sessionParticipants: participants,
      coordinatorSlug: 'albios',
    });
    expect(result.recipients).toEqual(['nova', 'lyra']);
    expect(result.addressedDirectly).toBe(true);
  });

  it('reports mentions of characters who are not in the session', () => {
    const result = resolveRecipients({ text: '@orion help', sessionParticipants: participants, coordinatorSlug: 'albios' });
    expect(result.recipients).toEqual(['albios']);
    expect(result.unknownMentions).toEqual(['orion']);
  });

  it('ignores e-mail addresses', () => {
    expect(extractMentions('write to info@example.com')).toEqual([]);
  });
});

describe('autonomous collaboration policy', () => {
  const now = new Date('2026-11-06T12:00:00Z');
  const grant: CollaborationGrant = {
    id: randomUUID(),
    userId: randomUUID(),
    sessionId: randomUUID(),
    characters: ['albios', 'nova'],
    maxTurns: 10,
    maxTokens: 50_000,
    expiresAt: '2026-11-06T13:00:00Z',
    requiresApprovalFor: ['send_email'],
    revokedAt: null,
  };
  const usage = { turnsUsed: 2, tokensUsed: 10_000 };

  it('allows a step within all limits', () => {
    expect(evaluateAutonomousStep(grant, usage, { characterSlug: 'nova', estimatedTokens: 4_000 }, now)).toEqual({
      outcome: 'allow',
    });
  });

  it.each([
    ['grant_revoked', { ...grant, revokedAt: '2026-11-06T11:00:00Z' }, usage, { characterSlug: 'nova', estimatedTokens: 1 }],
    ['grant_expired', { ...grant, expiresAt: '2026-11-06T11:59:59Z' }, usage, { characterSlug: 'nova', estimatedTokens: 1 }],
    ['character_not_authorized', grant, usage, { characterSlug: 'lyra', estimatedTokens: 1 }],
    ['turn_limit_reached', grant, { turnsUsed: 10, tokensUsed: 0 }, { characterSlug: 'nova', estimatedTokens: 1 }],
    ['token_budget_exceeded', grant, usage, { characterSlug: 'nova', estimatedTokens: 40_001 }],
  ] as const)('denies with %s', (code, testGrant, testUsage, step) => {
    expect(evaluateAutonomousStep(testGrant, testUsage, step, now)).toEqual({ outcome: 'deny', code });
  });

  it('pauses for approval on protected tools', () => {
    expect(
      evaluateAutonomousStep(grant, usage, { characterSlug: 'nova', tool: 'send_email', estimatedTokens: 100 }, now),
    ).toEqual({ outcome: 'needs_approval', code: 'approval_required' });
  });
});

describe('message envelope', () => {
  const base = {
    id: randomUUID(),
    sessionId: randomUUID(),
    from: { type: 'character', id: 'albios' },
    to: [{ type: 'character', id: 'nova' }],
    intent: 'delegate_task',
    payload: { task: 'market_research', topic: 'honey marketplaces' },
    modality: 'text',
    createdAt: '2026-11-06T12:00:00Z',
  };

  it('accepts a structured, language-independent message', () => {
    expect(messageEnvelopeSchema.safeParse(base).success).toBe(true);
  });

  it('requires free text to carry a supported language', () => {
    expect(messageEnvelopeSchema.safeParse({ ...base, content: { text: 'Merhaba', lang: 'tr' } }).success).toBe(true);
    expect(messageEnvelopeSchema.safeParse({ ...base, content: { text: 'Hallo', lang: 'de' } }).success).toBe(false);
  });

  it('rejects unknown intents', () => {
    expect(messageEnvelopeSchema.safeParse({ ...base, intent: 'grant_admin' }).success).toBe(false);
  });
});
