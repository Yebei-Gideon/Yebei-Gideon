export type ContactSubject
  = | 'engineering-role'
    | 'project-collaboration'
    | 'consulting-inquiry'
    | 'general';

export interface ContactSubmission {
  name: string;
  email: string;
  subject: ContactSubject;
  organization?: string;
  message: string;
}

export interface RenderedEmail {
  subject: string;
  html: string;
  text: string;
}

const SUBJECT_LABELS: Record<ContactSubject, string> = {
  'engineering-role': 'Software Engineering Role / Opportunity',
  'project-collaboration': 'Technical Collaboration / Open Source',
  'consulting-inquiry': 'System / Web Development Inquiry',
  'general': 'General Technical Question',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatMessageHtml(message: string): string {
  return escapeHtml(message).replace(/\r?\n/g, '<br>');
}

function formatTimestamp(iso: string): string {
  try {
    return `${new Intl.DateTimeFormat('en-GB', {
      dateStyle: 'medium',
      timeStyle: 'short',
      timeZone: 'Africa/Nairobi',
    }).format(new Date(iso))} EAT`;
  } catch {
    return iso;
  }
}

export function buildOwnerNotificationEmail(
  submission: ContactSubmission,
  meta: { referenceId: string; receivedAt: string; siteUrl: string },
): RenderedEmail {
  const topicLabel = SUBJECT_LABELS[submission.subject] ?? 'General Inquiry';
  const safeName = escapeHtml(submission.name);
  const safeEmail = escapeHtml(submission.email);
  const safeOrg = submission.organization
    ? escapeHtml(submission.organization)
    : 'Not specified';
  const safeTopic = escapeHtml(topicLabel);
  const safeRef = escapeHtml(meta.referenceId);
  const formattedTime = escapeHtml(formatTimestamp(meta.receivedAt));
  const messageHtml = formatMessageHtml(submission.message);

  const subject = `[Portfolio // ${topicLabel}] ${submission.name}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#09090b;color:#fafafa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#09090b;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;border:1px solid #27272a;background-color:#0c0c0e;">
          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #27272a;">
              <p style="margin:0 0 8px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#10b981;">
                01 // INBOUND PORTFOLIO DISPATCH
              </p>
              <h1 style="margin:0;font-size:20px;line-height:1.3;font-weight:700;color:#fafafa;">
                New Inquiry from ${safeName}
              </h1>
            </td>
          </tr>

          <tr>
            <td style="padding:0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;width:36%;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#a1a1aa;">
                    Sender
                  </td>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-size:14px;color:#fafafa;font-weight:600;">
                    ${safeName}
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#a1a1aa;">
                    Reply Email
                  </td>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-size:14px;">
                    <a href="mailto:${safeEmail}" style="color:#10b981;text-decoration:none;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:13px;">
                      ${safeEmail}
                    </a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#a1a1aa;">
                    Inquiry Topic
                  </td>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-size:14px;color:#fafafa;">
                    ${safeTopic}
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#a1a1aa;">
                    Organization
                  </td>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-size:14px;color:#d4d4d8;">
                    ${safeOrg}
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.06em;color:#a1a1aa;">
                    Timestamp
                  </td>
                  <td style="padding:14px 28px;border-bottom:1px solid #27272a;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:12px;color:#a1a1aa;">
                    ${formattedTime}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #27272a;">
              <p style="margin:0 0 10px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#a1a1aa;">
                Message Body
              </p>
              <div style="padding:16px;border:1px solid #27272a;background-color:#09090b;font-size:14px;line-height:1.65;color:#e4e4e7;">
                ${messageHtml}
              </div>
            </td>
          </tr>

          <tr>
            <td style="padding:18px 28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;color:#71717a;">
                    REF // ${safeRef}
                  </td>
                  <td align="right">
                    <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: ${topicLabel}`)}" style="display:inline-block;padding:8px 14px;border:1px solid #10b981;color:#10b981;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;text-decoration:none;">
                      Reply Directly
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    '01 // INBOUND PORTFOLIO DISPATCH',
    `New Inquiry from ${submission.name}`,
    '',
    `Sender:       ${submission.name}`,
    `Reply Email:  ${submission.email}`,
    `Topic:        ${topicLabel}`,
    `Organization: ${submission.organization || 'Not specified'}`,
    `Timestamp:    ${formatTimestamp(meta.receivedAt)}`,
    `Reference:    ${meta.referenceId}`,
    '',
    '--- MESSAGE ---',
    submission.message,
  ].join('\n');

  return { subject, html, text };
}

export function buildAutoReplyEmail(
  submission: ContactSubmission,
  meta: { referenceId: string; receivedAt: string; siteUrl: string },
): RenderedEmail {
  const topicLabel = SUBJECT_LABELS[submission.subject] ?? 'General Inquiry';
  const firstName = submission.name.trim().split(/\s+/)[0] || submission.name;
  const safeFirstName = escapeHtml(firstName);
  const safeTopic = escapeHtml(topicLabel);
  const safeRef = escapeHtml(meta.referenceId);
  const safeSiteUrl = escapeHtml(meta.siteUrl.replace(/\/$/, ''));
  const messageHtml = formatMessageHtml(submission.message);

  const subject = `Message received [${meta.referenceId}] // Gideon Yebei`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background-color:#09090b;color:#fafafa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#09090b;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;border:1px solid #27272a;background-color:#0c0c0e;">
          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #27272a;">
              <p style="margin:0 0 8px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#10b981;">
                TRANSMISSION CONFIRMED // ${safeRef}
              </p>
              <h1 style="margin:0;font-size:20px;line-height:1.3;font-weight:700;color:#fafafa;">
                Thank you for reaching out, ${safeFirstName}.
              </h1>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 28px;border-bottom:1px solid #27272a;font-size:14px;line-height:1.65;color:#d4d4d8;">
              <p style="margin:0 0 14px 0;">
                Your message has been received and logged. I review incoming inquiries regularly and typically respond within <strong style="color:#fafafa;">24 to 48 hours</strong> (EAT / UTC+3).
              </p>
              <p style="margin:0;">
                If you have additional context, links, or technical specifications to share in the meantime, simply reply directly to this email.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:22px 28px;border-bottom:1px solid #27272a;">
              <p style="margin:0 0 12px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;text-transform:uppercase;letter-spacing:0.08em;color:#a1a1aa;">
                Summary of Your Note
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #27272a;background-color:#09090b;">
                <tr>
                  <td style="padding:12px 16px;border-bottom:1px solid #27272a;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;color:#a1a1aa;">
                    TOPIC // <span style="color:#fafafa;">${safeTopic}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 16px;font-size:13px;line-height:1.6;color:#a1a1aa;">
                    ${messageHtml}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 28px;">
              <p style="margin:0 0 12px 0;font-size:13px;color:#fafafa;font-weight:600;">
                Gideon Yebei
              </p>
              <p style="margin:0 0 14px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;color:#a1a1aa;">
                Software Engineer · Nairobi, Kenya
              </p>
              <p style="margin:0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;">
                <a href="${safeSiteUrl}/projects" style="color:#10b981;text-decoration:none;">Projects</a>
                &nbsp;&middot;&nbsp;
                <a href="${safeSiteUrl}/resume" style="color:#10b981;text-decoration:none;">Resume</a>
                &nbsp;&middot;&nbsp;
                <a href="https://github.com/Yebei-Gideon" style="color:#10b981;text-decoration:none;">GitHub</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const text = [
    `TRANSMISSION CONFIRMED // ${meta.referenceId}`,
    '',
    `Hi ${firstName},`,
    '',
    'Thank you for reaching out. Your message has been received and logged.',
    'I review incoming inquiries regularly and typically respond within 24 to 48 hours (EAT / UTC+3).',
    '',
    'If you have additional context, links, or technical specifications to share, reply directly to this email.',
    '',
    `Topic: ${topicLabel}`,
    '--- YOUR MESSAGE ---',
    submission.message,
    '',
    'Gideon Yebei',
    'Software Engineer | Nairobi, Kenya',
    `${meta.siteUrl.replace(/\/$/, '')}/projects`,
  ].join('\n');

  return { subject, html, text };
}
