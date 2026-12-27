import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { replyToPortfolioChat } from '../controllers/chatController.js';

const router = Router();

const chatRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Chat is temporarily rate-limited. Please try again in a few minutes.',
  },
});

router.post('/', chatRateLimiter, replyToPortfolioChat);

export default router;
