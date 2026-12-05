import { buildAutoReplyEmail, buildOwnerNotificationEmail } from '#server/utils/contact-email-templates.ts';
import nodemailer from 'nodemailer';
import { z } from 'zod';

import type { Transporter } from 'nodemailer';

const contactBodySchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(100),
  email: z.string().trim().email('Please provide a valid email address.').max(160),
  subject: z.enum([
    'engineering-role',
    'project-collaboration',
    'consulting-inquiry',
    'general',
  ]).default('general'),
  organization: z.string().trim().max(120).optional(),
  message: z.string().trim().min(20, 'Please include a bit more detail (at least 20 characters).').max(4000),
  turnstileToken: z.string().min(1, 'Please complete the verification challenge.'),
  website: z.string().max(0).optional(),
});

let cachedTransporter: Transporter | null = null;
let cachedTransportKey = '';

function getSmtpTransporter(config: {
  smtpHost: string;
  smtpPort: string | number;
  smtpSecure: string | boolean;
  smtpUser: string;
  smtpPass: string;
}): Transporter {
  const port = Number(config.smtpPort) || 465;
  const secure = String(config.smtpSecure) === 'true' || port === 465;
  const key = `${config.smtpHost}:${port}:${secure}:${config.smtpUser}`;

  if (cachedTransporter && cachedTransportKey === key) {
    return cachedTransporter;
  }

  cachedTransporter = nodemailer.createTransport({
    host: config.smtpHost,
    port,
    secure,
    pool: true,
    maxConnections: 3,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass,
    },
  });

  cachedTransportKey = key;
  return cachedTransporter;
}

function createReferenceId(): string {
  const randomPart = crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `MSG-${randomPart}`;
}

export default defineEventHandler(async (event) => {
  const rawBody = await readBody(event);
  const parsed = contactBodySchema.safeParse(rawBody);

  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Validation failed. Please check the form fields.',
      data: parsed.error.flatten().fieldErrors,
    });
  }

  const { turnstileToken, website, ...submission } = parsed.data;

  // Silently accept honeypot triggers without sending emails
  if (website) {
    return {
      ok: true,
      receivedAt: new Date().toISOString(),
    };
  }

  const verification = await verifyTurnstileToken(turnstileToken);
  if (!verification.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Bot verification failed. Please try again.',
    });
  }

  const { public: { siteUrl }, smtp } = useRuntimeConfig(event);

  if (!smtp.host || !smtp.user || !smtp.pass) {
    console.error('[Contact API] Missing SMTP credentials in runtime configuration.');
    throw createError({
      statusCode: 503,
      statusMessage: 'Email service is temporarily unavailable. Please email yebei@nodewave.net directly.',
    });
  }

  const receivedAt = new Date().toISOString();
  const referenceId = createReferenceId();
  const fromAddress = `"${smtp.contactFromName || 'Gideon Yebei'}" <${smtp.contactFromEmail || smtp.user}>`;
  const toAddress = smtp.contactToEmail || smtp.user;

  const ownerEmail = buildOwnerNotificationEmail(submission, {
    referenceId,
    receivedAt,
    siteUrl,
  });

  const autoReplyEmail = buildAutoReplyEmail(submission, {
    referenceId,
    receivedAt,
    siteUrl,
  });

  const transporter = getSmtpTransporter({
    smtpUser: smtp.user,
    smtpPass: smtp.pass,
    smtpPort: smtp.port,
    smtpHost: smtp.host,
    smtpSecure: smtp.secure,
  });

  try {
    // 1. Deliver inquiry to your primary inbox
    const ownerInfo = await transporter.sendMail({
      from: fromAddress,
      to: toAddress,
      replyTo: `"${submission.name.replace(/"/g, '')}" <${submission.email}>`,
      subject: ownerEmail.subject,
      html: ownerEmail.html,
      text: ownerEmail.text,
    });

    // 2. Dispatch auto-reply receipt to the sender
    await transporter.sendMail({
      from: fromAddress,
      to: submission.email,
      replyTo: toAddress,
      subject: autoReplyEmail.subject,
      html: autoReplyEmail.html,
      text: autoReplyEmail.text,
      headers: {
        'Auto-Submitted': 'auto-replied',
        'X-Auto-Response-Suppress': 'All',
      },
    }).catch((autoReplyErr) => {
      console.warn('[Contact API] Auto-reply delivery failed:', autoReplyErr);
    });

    return {
      ok: true,
      referenceId,
      receivedAt,
      messageId: ownerInfo.messageId,
    };
  } catch (err) {
    console.error('[Contact API] SMTP send failed:', err);
    throw createError({
      statusCode: 502,
      statusMessage: 'Unable to send your message right now. Please try again shortly.',
    });
  }
});
