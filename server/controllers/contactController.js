import mongoose from 'mongoose';
import { ContactMessage } from '../models/ContactMessage.js';
import { sendContactNotification } from '../utils/mailer.js';

export async function submitContactMessage(req, res, next) {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message:
          'Contact database is currently unavailable. Please reach out directly at cdivyanshu98@gmail.com.',
      });
    }

    const { name, email, subject, message } = req.validatedContact;
    const attachment = req.validatedAttachment;

    const savedMessage = await ContactMessage.create({
      name,
      email,
      subject,
      message,
      ...(attachment
        ? {
            attachment: {
              originalName: attachment.originalName,
              mimeType: attachment.mimeType,
              size: attachment.size,
            },
          }
        : {}),
      status: 'new',
    });

    const mailResult = await sendContactNotification({
      name: savedMessage.name,
      email: savedMessage.email,
      subject: savedMessage.subject,
      message: savedMessage.message,
      createdAt: savedMessage.createdAt,
      attachment,
    });

    return res.status(201).json({
      success: true,
      message: mailResult.sent
        ? 'Thank you for reaching out. Your message has been sent to Dibyanshu.'
        : 'Thank you for reaching out. Your message has been received.',
      data: {
        id: savedMessage._id,
        createdAt: savedMessage.createdAt,
        emailNotified: mailResult.sent,
        hasAttachment: Boolean(attachment),
      },
    });
  } catch (error) {
    return next(error);
  }
}
