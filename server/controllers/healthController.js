import { getDatabaseStatus } from '../config/db.js';

export function getHealthStatus(req, res) {
  const database = getDatabaseStatus();

  return res.status(200).json({
    success: true,
    status: 'ok',
    service: 'dibyanshu-portfolio-api',
    database,
    uptimeSeconds: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  });
}
