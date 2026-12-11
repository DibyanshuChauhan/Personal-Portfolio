import { z } from 'zod';
import { sanitizePlainText } from '../utils/sanitize.js';

const contactSchema = z.object({
  name: z
    .string({ required_error: 'Name is required.' })
    .transform((val) => sanitizePlainText(val))
    .pipe(
      z
        .string()
        .min(2, 'Please enter at least 2 characters for your name.')
        .max(100, 'Name must be 100 characters or fewer.')
    ),
  email: z
    .string({ required_error: 'Email address is required.' })
    .transform((val) => sanitizePlainText(val).toLowerCase())
    .pipe(
      z
        .string()
        .email('Enter an email address in the format you@example.com.')
        .max(160, 'Email must be 160 characters or fewer.')
    ),
  subject: z
    .string({ required_error: 'Subject is required.' })
    .transform((val) => sanitizePlainText(val))
    .pipe(
      z
        .string()
        .min(3, 'Subject must be at least 3 characters.')
        .max(150, 'Subject must be 150 characters or fewer.')
    ),
  message: z
    .string({ required_error: 'Message is required.' })
    .transform((val) => sanitizePlainText(val, { preserveNewlines: true }))
    .pipe(
      z
        .string()
        .min(10, 'Please include at least 10 characters in your message.')
        .max(3000, 'Message must be 3000 characters or fewer.')
    ),
  // Honeypot field hidden from human users and assistive tech
  honeyRef: z.string().optional().default(''),
});

export function validateContactPayload(req, res, next) {
  const parsed = contactSchema.safeParse(req.body ?? {});

  if (!parsed.success) {
    const fieldErrors = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (key && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return res.status(400).json({
      success: false,
      message: 'Please correct the highlighted fields and try again.',
      errors: fieldErrors,
    });
  }

  // Reject automated bots that fill the hidden honeypot field
  if (parsed.data.honeyRef && parsed.data.honeyRef.trim().length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Submission could not be verified.',
    });
  }

  // Basic spam heuristic: reject messages packed with excessive URLs
  const urlMatches = parsed.data.message.match(/https?:\/\//gi) || [];
  if (urlMatches.length > 4) {
    return res.status(400).json({
      success: false,
      message: 'Message contains too many external links.',
      errors: {
        message: 'Please limit external links in your message.',
      },
    });
  }

  req.validatedContact = {
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject,
    message: parsed.data.message,
  };

  return next();
}
