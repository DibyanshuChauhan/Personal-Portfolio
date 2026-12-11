import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { escapeHtml } from './sanitize.js';

let cachedTransporter = null;

function isMailerConfigured() {
  return Boolean(env.smtp.host && env.smtp.user && env.smtp.pass);
}

function getTransporter() {
  if (!isMailerConfigured()) return null;
  if (cachedTransporter) return cachedTransporter;

  cachedTransporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });

  return cachedTransporter;
}

/**
 * Sends a notification email (with optional PDF/Word attachment) to the configured inbox.
 * Returns { sent: boolean, reason?: string } and never throws credentials.
 */
export async function sendContactNotification({
  name,
  email,
  subject,
  message,
  createdAt,
  attachment,
}) {
  const transporter = getTransporter();
  if (!transporter) {
    console.warn('[mailer] Email skipped: set SMTP_USER and SMTP_PASS in .env to deliver emails.');
    return { sent: false, reason: 'smtp_not_configured' };
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');
  const safeAttachmentName = attachment ? escapeHtml(attachment.originalName) : '';

  try {
    await transporter.sendMail({
      from: `"Portfolio Inquiry" <${env.smtp.user}>`,
      to: env.smtp.receiverEmail,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: [
        `New portfolio inquiry received`,
        `From: ${name} <${email}>`,
        `Subject: ${subject}`,
        `Timestamp: ${new Date(createdAt).toISOString()}`,
        attachment ? `Attachment: ${attachment.originalName} (${Math.ceil(attachment.size / 1024)} KB)` : null,
        ``,
        message,
      ]
        .filter((line) => line !== null)
        .join('\n'),
      html: `
        <div style="font-family: Inter, Arial, sans-serif; background:#101110; color:#F1F0E8; padding:24px; border:1px solid #30332E;">
          <p style="font-family: monospace; font-size:12px; color:#C5F36A; letter-spacing:0.12em; text-transform:uppercase; margin:0 0 12px;">
            DIBYANSHU.CHAUHAN // INCOMING INQUIRY
          </p>
          <h2 style="margin:0 0 16px; font-size:20px; color:#F1F0E8;">${safeSubject}</h2>
          <p style="margin:0 0 8px; color:#9B9E97;"><strong>Sender:</strong> ${safeName} (${safeEmail})</p>
          <p style="margin:0 0 8px; color:#9B9E97;"><strong>Received:</strong> ${new Date(createdAt).toUTCString()}</p>
          ${
            attachment
              ? `<p style="margin:0 0 20px; color:#C5F36A;"><strong>Attachment:</strong> ${safeAttachmentName} (${Math.ceil(attachment.size / 1024)} KB)</p>`
              : `<div style="margin-bottom:20px;"></div>`
          }
          <div style="background:#191B19; border:1px solid #30332E; padding:16px; line-height:1.6; color:#F1F0E8;">
            ${safeMessage}
          </div>
        </div>
      `,
      attachments: attachment
        ? [
            {
              filename: attachment.originalName,
              content: attachment.buffer,
              contentType: attachment.mimeType,
            },
          ]
        : [],
    });
    return { sent: true };
  } catch (error) {
    console.error('[mailer] Notification dispatch failed:', error.message);
    return { sent: false, reason: 'smtp_send_failed' };
  }
}
