import dns from 'node:dns';
import mongoose from 'mongoose';
import { env } from './env.js';

let isConnected = false;

function isLoopbackOnlyDns() {
  try {
    const servers = dns.getServers();
    return (
      servers.length > 0 &&
      servers.every((addr) => addr === '127.0.0.1' || addr === '::1')
    );
  } catch {
    return false;
  }
}

/**
 * Establishes a MongoDB connection when MONGODB_URI is configured.
 * Fails gracefully in development so non-DB health/static routes can still run.
 */
export async function connectDatabase() {
  if (!env.mongodbUri || env.mongodbUri.includes('<username>')) {
    console.warn('[db] MONGODB_URI is not configured. Contact form persistence is disabled until configured.');
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    isConnected = true;
    return true;
  }

  mongoose.set('strictQuery', true);
  const options = { serverSelectionTimeoutMS: 10000 };

  try {
    await mongoose.connect(env.mongodbUri, options);
    isConnected = true;
    console.log('[db] Connected to MongoDB.');
    return true;
  } catch (error) {
    const isSrvLookupFailure =
      env.mongodbUri.startsWith('mongodb+srv://') &&
      (/querySrv/i.test(error.message) || isLoopbackOnlyDns());

    if (isSrvLookupFailure) {
      try {
        dns.setServers(['8.8.8.8', '1.1.1.1']);
        await mongoose.connect(env.mongodbUri, options);
        isConnected = true;
        console.log('[db] Connected to MongoDB.');
        return true;
      } catch (retryError) {
        isConnected = false;
        console.error('[db] Failed to connect to MongoDB:', retryError.message);
        return false;
      }
    }

    isConnected = false;
    console.error('[db] Failed to connect to MongoDB:', error.message);
    return false;
  }
}

export function getDatabaseStatus() {
  const states = {
    0: 'disconnected',
    1: 'connected',
    2: 'connecting',
    3: 'disconnecting',
  };
  return {
    connected: mongoose.connection.readyState === 1 && isConnected,
    state: states[mongoose.connection.readyState] || 'unknown',
  };
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
    isConnected = false;
  }
}
