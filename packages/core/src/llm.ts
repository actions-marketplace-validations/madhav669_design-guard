import type { LLMProvider } from './types.js';

export interface OpenAIProviderOptions {
  apiKey: string;
  baseUrl?: string;
  model?: string;
}

/**
 * OpenAI-compatible HTTP LLM provider using native fetch (works with OpenAI, Groq, OpenRouter, Ollama).
 */
export class OpenAICompatibleProvider implements LLMProvider {
  readonly name: string;
  private readonly apiKey: string;
  private readonly baseUrl: string;
  private readonly model: string;

  constructor(options: OpenAIProviderOptions) {
    this.apiKey = options.apiKey;
    this.baseUrl = (options.baseUrl ?? 'https://api.openai.com/v1').replace(/\/$/, '');
    this.model = options.model ?? 'gpt-4o-mini';
    this.name = `openai-compatible:${this.model}`;
  }

  async complete(prompt: string, systemPrompt?: string): Promise<string> {
    const messages: Array<{ role: string; content: string }> = [];
    if (systemPrompt) {
      messages.push({ role: 'system', content: systemPrompt });
    }
    messages.push({ role: 'user', content: prompt });

    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        temperature: 0.1,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`LLM request failed (${response.status}): ${errorText}`);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    return data.choices?.[0]?.message?.content?.trim() ?? '';
  }
}

/**
 * Creates an LLM provider from environment variables if configured (`DESIGN_GUARD_LLM_API_KEY` or `OPENAI_API_KEY`).
 */
export function createEnvLLMProvider(): LLMProvider | undefined {
  const apiKey = process.env.DESIGN_GUARD_LLM_API_KEY ?? process.env.OPENAI_API_KEY;
  if (!apiKey) return undefined;

  return new OpenAICompatibleProvider({
    apiKey,
    baseUrl: process.env.DESIGN_GUARD_LLM_BASE_URL,
    model: process.env.DESIGN_GUARD_LLM_MODEL,
  });
}
