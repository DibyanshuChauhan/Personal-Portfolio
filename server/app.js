import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from './config/env.js';
import { apiRateLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFoundApiHandler } from './middleware/errorHandler.js';
import healthRoutes from './routes/healthRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:', 'blob:'],
          connectSrc: ["'self'", ...env.allowedOrigins],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
        },
      },
      crossOriginEmbedderPolicy: false,
    })
  );

  app.use((req, res, next) =>
    cors({
      origin(origin, callback) {
        // Allow non-browser clients (curl, server health checks).
        if (!origin) return callback(null, true);

        // A single Render service serves both the UI and API. Browsers still send an
        // Origin header for same-origin API requests, so recognize the service's own
        // host without requiring its generated Render URL in ALLOWED_ORIGINS.
        try {
          if (new URL(origin).host === req.get('host')) {
            return callback(null, true);
          }
        } catch {
          // Invalid Origin values fall through to the explicit allow-list check.
        }

        if (env.allowedOrigins.includes(origin)) {
          return callback(null, true);
        }
        return callback(new Error('Origin not allowed by CORS'));
      },
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept'],
      maxAge: 600,
    })(req, res, next)
  );

  app.use(express.json({ limit: '32kb' }));
  app.use(express.urlencoded({ extended: false, limit: '32kb' }));

  app.use('/api', apiRateLimiter);
  app.use('/api/health', healthRoutes);
  app.use('/api/contact', contactRoutes);
  app.use('/api/chat', chatRoutes);

  // Serve resume PDF directly if requested from backend
  const publicResumePath = path.resolve(__dirname, 'public/Dibyanshu_Chauhan_Resume.pdf');
  const rootResumePath = path.resolve(__dirname, '../RESUME.pdf');
  app.get('/api/resume', (req, res, next) => {
    const resumeFile = fs.existsSync(publicResumePath) ? publicResumePath : rootResumePath;
    if (!fs.existsSync(resumeFile)) {
      return res.status(404).json({ success: false, message: 'Resume file not found.' });
    }
    return res.download(resumeFile, 'Dibyanshu_Chauhan_Resume.pdf', (err) => {
      if (err && !res.headersSent) next(err);
    });
  });

  app.use('/api', notFoundApiHandler);

  // Serve built React frontend from server/public
  const publicDirPath = path.resolve(__dirname, 'public');
  if (fs.existsSync(publicDirPath)) {
    app.use(
      express.static(publicDirPath, {
        maxAge: '7d',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
          }
        },
      })
    );

    // SPA fallback for React Router (including custom 404 page)
    app.use((req, res, next) => {
      if (req.method !== 'GET') return next();
      if (!req.accepts('html')) return next();
      return res.sendFile(path.join(publicDirPath, 'index.html'));
    });
  }

  app.use(errorHandler);
  return app;
}
