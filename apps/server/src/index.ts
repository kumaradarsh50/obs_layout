import http from 'node:http';
import { createApp } from './app.js';
import { env } from './config/env.js';
import { paths } from './config/paths.js';
import { realtimeHub } from './services/realtime/realtime.service.js';
import { logger } from './utils/logger.js';

const app = createApp();
const httpServer = http.createServer(app);
realtimeHub.attach(httpServer);

const server = httpServer.listen(env.port, env.host, () => {
  logger.info(
    `MissEVIL overlay server listening at http://${env.host}:${env.port}`,
  );
  logger.info(`Public assets root: ${paths.assetsRoot}`);
});

server.on('error', (error) => {
  logger.error('MissEVIL overlay server failed to start', {
    message: error instanceof Error ? error.message : String(error),
  });
  process.exitCode = 1;
});

for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.on(signal, () => {
    server.close(() => {
      logger.info(`MissEVIL overlay server stopped after ${signal}`);
      process.exit(0);
    });
  });
}
