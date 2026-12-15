import 'server-only';
import { z } from 'zod';

/**
 * Server-side environment, validated once at startup.
 *
 * Secrets (ANTHROPIC_API_KEY, SUPABASE_SECRET_KEY, DATABASE_URL) never use the
 * NEXT_PUBLIC_ prefix, and importing this module from a client component fails
 * the build because of `server-only`. Every value is optional so the app still
 * builds and renders its public pages before the services are connected;
 * features that need a missing value report "not configured" at runtime.
 */
const envSchema = z.object({
  DATABASE_URL: z.url().optional(),
  ANTHROPIC_API_KEY: z.string().min(1).optional(),
  AI_MODEL_PRIMARY: z.string().min(1).default('claude-opus-5-5'),
  AI_MODEL_FAST: z.string().min(1).default('claude-opus-5-5'),
  AI_EFFORT: z.enum(['low', 'medium', 'high']).default('medium'),
  SUPABASE_SECRET_KEY: z.string().min(1).optional(),
});

export const env = envSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL || undefined,
  ANTHROPIC_API_KEY: process.env.ANTHROPIC_API_KEY || undefined,
  AI_MODEL_PRIMARY: process.env.AI_MODEL_PRIMARY || undefined,
  AI_MODEL_FAST: process.env.AI_MODEL_FAST || undefined,
  AI_EFFORT: process.env.AI_EFFORT || undefined,
  SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY || undefined,
});
