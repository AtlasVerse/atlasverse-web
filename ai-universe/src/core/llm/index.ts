import 'server-only';
import Anthropic from '@anthropic-ai/sdk';
import { env } from '@/lib/env';
import { AnthropicProvider } from './anthropic';
import type { LanguageModelProvider } from './provider';

let provider: LanguageModelProvider | null = null;

/** The configured model provider, or null while no API key is set. */
export function getLanguageModelProvider(): LanguageModelProvider | null {
  if (!env.ANTHROPIC_API_KEY) return null;
  provider ??= new AnthropicProvider({
    client: new Anthropic({ apiKey: env.ANTHROPIC_API_KEY }),
    models: { primary: env.AI_MODEL_PRIMARY, fast: env.AI_MODEL_FAST },
    effort: env.AI_EFFORT,
  });
  return provider;
}
