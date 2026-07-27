import 'server-only';

import OpenAI from 'openai';

import { getServerEnv } from '@/config/env';

/**
 * Temporary direct OpenAI access.
 *
 * This module is deliberately transport only: it constructs a configured
 * client and nothing else. No prompts, no model selection, no orchestration
 * logic. When Genesis orchestration lands, this is the single seam that gets
 * swapped, so no caller should reach past it to construct its own client.
 */

let cachedClient: OpenAI | null = null;

/**
 * Return the shared OpenAI client, constructing it on first use.
 *
 * Construction is lazy so that importing this module never forces env
 * validation at build time.
 */
export function getOpenAIClient(): OpenAI {
  if (cachedClient) return cachedClient;

  const env = getServerEnv();

  cachedClient = new OpenAI({
    apiKey: env.OPENAI_API_KEY,
  });

  return cachedClient;
}
