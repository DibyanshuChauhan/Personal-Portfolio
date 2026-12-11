import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { env } from './config/env.js';

const app = createApp();
let server;

async function startServer() {
  await connectDatabase();

  server = app.listen(env.port, () => {
    console.log(`[server] Running in ${env.nodeEnv} mode on http://localhost:${env.port}`);
  });
}

async function shutdown(signal) {
  console.log(`[server] Received ${signal}. Shutting down gracefully...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await disconnectDatabase();
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer().catch((err) => {
  console.error('[server] Fatal startup error:', err);
  process.exit(1);
});
