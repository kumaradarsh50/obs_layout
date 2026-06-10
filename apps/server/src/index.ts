import http from 'node:http';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { paths } from './config/paths.js';
import { realtimeHub } from './services/realtime/realtime.service.js';
import { logger } from './utils/logger.js';

const app = createApp();
const httpServer = http.createServer(app);
realtimeHub.attach(httpServer);
let isShuttingDown = false;

const server = httpServer.listen(env.port, env.host, () => {
  logger.info(
    `MissEVIL overlay server listening at http://${env.host}:${env.port}`,
  );
  logger.info(`Public assets root: ${paths.assetsRoot}`);
});

server.on('error', (error) => {
  const message = error instanceof Error ? error.message : String(error);

  logger.error('MissEVIL overlay server failed to start', {
    message,
    port: env.port,
  });

  if (message.includes('EADDRINUSE')) {
    logger.error(
      `Port ${env.port} is already in use. Stop the existing server or set OVERLAY_SERVER_PORT to a free port.`,
    );
  }

  realtimeHub.close();
  process.exit(1);
});

function shutdown(signal: 'SIGINT' | 'SIGTERM') {
  if (isShuttingDown) {
    logger.info(`Shutdown already in progress after ${signal}.`);
    return;
  }

  isShuttingDown = true;
  realtimeHub.close();

  server.close((error) => {
    if (error) {
      logger.error('MissEVIL overlay server failed during shutdown', {
        message: error.message,
      });
      process.exit(1);
    }

    logger.info(`MissEVIL overlay server stopped after ${signal}`);
    process.exit(0);
  });
}

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => shutdown(signal));
}
