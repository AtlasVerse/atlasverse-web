import Anthropic from '@anthropic-ai/sdk';
import type { CharacterReplyEvent, CharacterReplyRequest, LanguageModelProvider, ModelTier } from './provider';

export interface AnthropicProviderOptions {
  client: Anthropic;
  models: Record<ModelTier, string>;
  effort: 'low' | 'medium' | 'high';
}

/**
 * Claude implementation of the provider contract.
 *
 * - Streams text so replies appear token by token.
 * - Caches the character's system prompt and the conversation prefix
 *   (top-level automatic caching), which makes long chats much cheaper.
 * - Enables server-side fallbacks: if the primary model declines a request,
 *   the API retries it on a suitable fallback model inside the same call.
 * - Thinking stays on (it cannot be disabled on this model family) and is not
 *   shown to users.
 */
export class AnthropicProvider implements LanguageModelProvider {
  constructor(private readonly options: AnthropicProviderOptions) {}

  async *streamCharacterReply(request: CharacterReplyRequest): AsyncIterable<CharacterReplyEvent> {
    const model = this.options.models[request.modelTier];

    const stream = this.options.client.beta.messages.stream(
      {
        model,
        max_tokens: request.maxOutputTokens,
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        output_config: { effort: this.options.effort },
        cache_control: { type: 'ephemeral' },
        system: [{ type: 'text', text: request.systemPrompt, cache_control: { type: 'ephemeral' } }],
        messages: request.history.map((turn) => ({ role: turn.role, content: turn.text })),
      },
      { signal: request.signal },
    );

    for await (const event of stream) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        yield { type: 'text_delta', text: event.delta.text };
      }
    }

    const message = await stream.finalMessage();
    if (message.stop_reason === 'refusal') {
      yield { type: 'declined', code: 'safety' };
      return;
    }

    yield {
      type: 'done',
      // The model that actually served the reply (differs from `model` after a fallback).
      model: message.model,
      truncated: message.stop_reason === 'max_tokens',
      usage: {
        inputTokens: message.usage.input_tokens,
        outputTokens: message.usage.output_tokens,
        cacheReadTokens: message.usage.cache_read_input_tokens ?? 0,
        cacheWriteTokens: message.usage.cache_creation_input_tokens ?? 0,
      },
    };
  }
}
