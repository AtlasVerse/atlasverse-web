import 'server-only';
import { z } from 'zod';

/**
 * Server-side environment, validated once at startup.
 * Nothing here is ever exposed to the browser: none of these names use the
 * NEXT_PUBLIC_ prefix, and importing this module from a client component
 * fails the build because of `server-only`.
 */
const envSchema = z.object({
  DATABASE_URL: z.url().optional(),
  ANTHROPIC_API_KEY: z.string().min(1).optional(),
  AI_MODEL_PRIMARY: z.string().min(1).default('claude-opus-5-5'),
  AI_MODEL_FAST: z.string().min(1).default('claude-opus-5-5'),
});

export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL || undefined,
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || undefined,
  AI_MODEL_PRIMARY: process.env.AI_MODEL_PRIMARY || undefined,
  AI_MODEL_FAST: process.env.AI_MODEL_FAST || undefined,
});
