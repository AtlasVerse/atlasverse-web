import { z } from 'zod';

/**
 * Authorised autonomous collaboration.
 *
 * Characters may work together without a user message only under a grant the
 * user created explicitly. Every autonomous step is checked here, in code; the
 * model is never trusted to enforce its own limits.
 */

export const collaborationGrantSchema = z.object({
  id: z.uuid(),
  userId: z.uuid(),
  sessionId: z.uuid(),
  /** Characters allowed to take part. */
  characters: z.array(z.string()).min(1),
  maxTurns: z.number().int().positive().max(200),
  maxTokens: z.number().int().positive(),
  expiresAt: z.iso.datetime(),
  /** Tools that always pause and ask the user first. */
  requiresApprovalFor: z.array(z.string()),
  revokedAt: z.iso.datetime().nullable(),
});

export type CollaborationGrant = z.infer<typeof collaborationGrantSchema>;

export interface CollaborationUsage {
  turnsUsed: number;
  tokensUsed: number;
}

export interface ProposedStep {
  characterSlug: string;
  /** Tool the character wants to call, if any. */
  tool?: string;
  /** Upper bound of tokens this step may consume. */
  estimatedTokens: number;
}

/** Decision codes double as i18n keys under `policy.*` so the UI can explain them in any language. */
export type PolicyDecision =
  | { outcome: 'allow' }
  | { outcome: 'needs_approval'; code: 'approval_required' }
  | {
      outcome: 'deny';
      code: 'grant_revoked' | 'grant_expired' | 'character_not_authorized' | 'turn_limit_reached' | 'token_budget_exceeded';
    };

export function evaluateAutonomousStep(
  grant: CollaborationGrant,
  usage: CollaborationUsage,
  step: ProposedStep,
  now: Date = new Date(),
): PolicyDecision {
  if (grant.revokedAt !== null) return { outcome: 'deny', code: 'grant_revoked' };
  if (now.getTime() >= new Date(grant.expiresAt).getTime()) return { outcome: 'deny', code: 'grant_expired' };
  if (!grant.characters.includes(step.characterSlug)) return { outcome: 'deny', code: 'character_not_authorized' };
  if (usage.turnsUsed >= grant.maxTurns) return { outcome: 'deny', code: 'turn_limit_reached' };
  if (usage.tokensUsed + step.estimatedTokens > grant.maxTokens) return { outcome: 'deny', code: 'token_budget_exceeded' };
  if (step.tool && grant.requiresApprovalFor.includes(step.tool)) {
    return { outcome: 'needs_approval', code: 'approval_required' };
  }
  return { outcome: 'allow' };
}
