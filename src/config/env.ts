import 'server-only';

import { z } from 'zod';

/**
 * Server-side environment contract.
 *
 * Values here may contain secrets and must never reach the client bundle.
 * The `server-only` import above turns an accidental client import into a
 * build error rather than a leaked key.
 */
/**
 * Declared once and applied to both the type check and the emptiness check.
 * A variable that is absent entirely fails the type check first, so without
 * this the caller would see zod's generic "expected string, received
 * undefined" rather than an actionable message.
 */
const missingOpenAiKey =
  'OPENAI_API_KEY is required. Copy .env.example to .env.local.';

const serverEnvSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'test', 'production'])
    .default('development'),

  /**
   * Temporary direct OpenAI access. This is expected to be replaced by
   * Genesis orchestration credentials once that layer exists.
   */
  OPENAI_API_KEY: z
    .string({ error: missingOpenAiKey })
    .min(1, missingOpenAiKey),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

/**
 * Escape hatch for pipelines that build the app without runtime secrets
 * (container image builds, lint-only CI jobs). Never set this in an
 * environment that actually serves traffic.
 */
const shouldSkipValidation =
  process.env.SKIP_ENV_VALIDATION === '1' ||
  process.env.SKIP_ENV_VALIDATION === 'true';

let cachedEnv: ServerEnv | null = null;

/**
 * Validate and return the server environment.
 *
 * Validation is lazy and memoised: it runs on first access rather than at
 * import time, so importing a module that touches env does not by itself
 * break a build performed without secrets.
 */
export function getServerEnv(): ServerEnv {
  if (cachedEnv) return cachedEnv;

  if (shouldSkipValidation) {
    cachedEnv = process.env as unknown as ServerEnv;
    return cachedEnv;
  }

  const parsed = serverEnvSchema.safeParse(process.env);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');

    throw new Error(`Invalid server environment variables:\n${details}`);
  }

  cachedEnv = parsed.data;
  return cachedEnv;
}
