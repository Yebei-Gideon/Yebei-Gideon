// server/utils/env.ts
/* eslint-disable node/no-process-env */
import process from 'node:process';

import { z } from 'zod';

const envSchema = z.object({
  NUXT_PUBLIC_SITE_URL: z.url(),
  NUXT_PUBLIC_TURNSTILE_SITE_KEY: z.string(),
  NUXT_TURNSTILE_SECRET_KEY: z.string(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid or missing environment variables:\n', z.prettifyError(parsed.error));
  throw new Error('Environment validation failed');
}

export const env = {
  siteUrl: parsed.data.NUXT_PUBLIC_SITE_URL,
  turnstileSiteKey: parsed.data.NUXT_PUBLIC_TURNSTILE_SITE_KEY,
  turnstileSecretKey: parsed.data.NUXT_TURNSTILE_SECRET_KEY,
} as const;
