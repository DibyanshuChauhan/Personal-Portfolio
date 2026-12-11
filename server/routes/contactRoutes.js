import { Router } from 'express';
import { submitContactMessage } from '../controllers/contactController.js';
import { contactRateLimiter } from '../middleware/rateLimiter.js';
import { parseContactAttachment } from '../middleware/uploadAttachment.js';
import { validateContactPayload } from '../middleware/validateContact.js';

const router = Router();

router.post('/', contactRateLimiter, parseContactAttachment, validateContactPayload, submitContactMessage);

export default router;
