import { env } from '../config/env.js';
import { getPortfolioAnswer } from '../services/cohereChatService.js';

const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 2000;

export async function replyToPortfolioChat(req, res, next) {
  try {
    if (!env.cohereApiKey) {
      return res.status(503).json({
        success: false,
        message: 'The portfolio assistant is not configured yet. Please contact Dibyanshu directly.',
      });
    }

    const { messages } = req.body ?? {};
    if (
      !Array.isArray(messages) ||
      messages.length < 1 ||
      messages.length > MAX_MESSAGES ||
      messages.some(
        (message) =>
          !message ||
          !['user', 'assistant'].includes(message.role) ||
          typeof message.content !== 'string' ||
          !message.content.trim() ||
          message.content.length > MAX_MESSAGE_LENGTH
      ) ||
      messages.at(-1)?.role !== 'user'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Send up to 12 non-empty chat messages, ending with your question (2,000 characters max each).',
      });
    }

    const answer = await getPortfolioAnswer(messages, env.cohereApiKey);
    return res.json({ success: true, answer });
  } catch (error) {
    return next(error);
  }
}
