/**
 * Decides which characters receive a user message.
 *
 * Rules:
 * - "@slug" mentions address those characters directly (only if they are in the session).
 * - Without a valid mention, the coordinator (ALBIOS) receives the message and
 *   decides whether to answer or delegate.
 */

const MENTION_PATTERN = /(^|[^\p{L}\p{N}_])@([\p{L}][\p{L}\p{N}-]{1,31})/gu;

export function extractMentions(text: string): string[] {
  const found = new Set<string>();
  for (const match of text.matchAll(MENTION_PATTERN)) {
    const handle = match[2];
    // Slugs are ASCII lowercase; normalise with the English locale so Turkish
    // dotted/dotless I rules do not change the result unexpectedly.
    if (handle) found.add(handle.toLocaleLowerCase('en'));
  }
  return [...found];
}

export interface RoutingInput {
  text: string;
  /** Slugs of characters currently in the session (coordinator included). */
  sessionParticipants: readonly string[];
  coordinatorSlug: string;
}

export interface RoutingResult {
  recipients: string[];
  /** Mentions that did not match a session participant; the UI can offer to invite them. */
  unknownMentions: string[];
  addressedDirectly: boolean;
}

export function resolveRecipients({ text, sessionParticipants, coordinatorSlug }: RoutingInput): RoutingResult {
  const present = new Set(sessionParticipants);
  const mentions = extractMentions(text);
  const recipients = mentions.filter((slug) => present.has(slug));
  const unknownMentions = mentions.filter((slug) => !present.has(slug));

  if (recipients.length === 0) {
    return { recipients: [coordinatorSlug], unknownMentions, addressedDirectly: false };
  }
  return { recipients, unknownMentions, addressedDirectly: true };
}
