// server/utils/env.ts
/* eslint-disable node/no-process-env */
import process from 'node:process';

import { z } from 'zod';

const booleanFromEnv = z
  .enum(['true', 'false', '1', '0'])
  .transform(val => val === 'true' || val === '1');

const envSchema = z.object({
  NUXT_PUBLIC_SITE_URL: z
    .string({
      error: 'NUXT_PUBLIC_SITE_URL is required',
    })
    .url('Must be a valid URL'),
  NUXT_PUBLIC_BLOG_SITE: z
    .string({ error: 'NUXT_PUBLIC_BLOG_SITE is required' })
    .url('Must be a valid URL'),
  NUXT_LOG_LEVEL: z.enum([
    'debug',
    'info',
    'warn',
    'error',
    'disabled',
  ]).optional(),
  NUXT_PUBLIC_TURNSTILE_SITE_KEY: z
    .string({
      error: 'NUXT_PUBLIC_TURNSTILE_SITE_KEY is required',
    })
    .min(1, 'Cannot be empty'),
  NUXT_TURNSTILE_SECRET_KEY: z
    .string({
      error: 'NUXT_TURNSTILE_SECRET_KEY is required',
    })
    .min(1, 'Cannot be empty'),
  NUXT_SMTP_HOST: z
    .string({ error: 'NUXT_SMTP_HOST is required' })
    .min(1, 'Cannot be empty'),
  NUXT_SMTP_PORT: z.coerce
    .number({ error: 'NUXT_SMTP_PORT is required and must be a port number' })
    .int()
    .min(1)
    .max(65535),
  NUXT_SMTP_SECURE: booleanFromEnv,
  NUXT_SMTP_USER: z
    .string({ error: 'NUXT_SMTP_USER is required' })
    .email('Must be a valid email address'),
  NUXT_SMTP_PASS: z
    .string({ error: 'NUXT_SMTP_PASS is required' })
    .min(1, 'Cannot be empty'),
  NUXT_CONTACT_FROM_NAME: z
    .string({ error: 'NUXT_CONTACT_FROM_NAME is required' })
    .min(1, 'Cannot be empty'),
  NUXT_CONTACT_FROM_EMAIL: z
    .string({ error: 'NUXT_CONTACT_FROM_EMAIL is required' })
    .email('Must be a valid email address'),
  NUXT_CONTACT_TO_EMAIL: z
    .string({ error: 'NUXT_CONTACT_TO_EMAIL is required' })
    .email('Must be a valid email address'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => {
      const key = issue.path.join('.') || 'UNKNOWN_KEY';
      const isMissing = process.env[key] === undefined || process.env[key] === '';
      return `  - ${key}: ${isMissing ? 'MISSING (not set in .env)' : issue.message}`;
    })
    .join('\n');

  const message = `Environment validation failed for the following variables:\n${details}`;
  console.error(`\n[ENV ERROR]\n${message}\n`);
  throw new Error(message);
}

export const env = {
  siteUrl: parsed.data.NUXT_PUBLIC_SITE_URL,
  blogUrl: parsed.data.NUXT_PUBLIC_BLOG_SITE,
  logLevel: process.env.NUXT_LOG_LEVEL ?? 'disabled',
  turnstileSiteKey: parsed.data.NUXT_PUBLIC_TURNSTILE_SITE_KEY,
  turnstileSecretKey: parsed.data.NUXT_TURNSTILE_SECRET_KEY,
  smtpHost: parsed.data.NUXT_SMTP_HOST,
  smtpPort: parsed.data.NUXT_SMTP_PORT,
  smtpSecure: parsed.data.NUXT_SMTP_SECURE,
  smtpUser: parsed.data.NUXT_SMTP_USER,
  smtpPass: parsed.data.NUXT_SMTP_PASS,
  contactFromName: parsed.data.NUXT_CONTACT_FROM_NAME,
  contactFromEmail: parsed.data.NUXT_CONTACT_FROM_EMAIL,
  contactToEmail: parsed.data.NUXT_CONTACT_TO_EMAIL,
} as const;
