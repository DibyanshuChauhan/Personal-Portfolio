import { env } from '../config/env.js';

export function notFoundApiHandler(req, res) {
  res.status(404).json({
    success: false,
    message: `API route ${req.method} ${req.originalUrl} not found.`,
  });
}

export function errorHandler(err, req, res, _next) {
  if (err?.message === 'Origin not allowed by CORS') {
    return res.status(403).json({
      success: false,
      message: 'CORS policy: Origin not permitted.',
    });
  }

  if (err?.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Malformed JSON request payload.',
    });
  }

  const statusCode = err?.statusCode || err?.status || 500;
  if (!env.isProduction) {
    console.error('[server error]', err);
  } else {
    console.error('[server error]', err?.message || 'Internal Server Error');
  }

  return res.status(statusCode).json({
    success: false,
    message: err.publicMessage || (statusCode >= 500 ? 'An unexpected server error occurred. Please try again later.' : err.message),
  });
}
