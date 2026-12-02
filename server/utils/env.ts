// server/utils/env.ts
/* eslint-disable node/no-process-env */
import process from 'node:process';

import { z } from 'zod';

const envSchema = z.object({
  NUXT_PUBLIC_SITE_URL: z.url(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid or missing environment variables:\n', z.prettifyError(parsed.error));
  throw new Error('Environment validation failed');
}

export const env = {
  siteUrl: parsed.data.NUXT_PUBLIC_SITE_URL,
} as const;
