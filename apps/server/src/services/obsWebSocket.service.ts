import { logger } from '../utils/logger.js';

export const obsWebSocketService = {
  async connect() {
    logger.info('OBS WebSocket integration is prepared but disabled in local mock mode.');
  },

  async refreshBrowserSource(sourceName: string) {
    logger.info('OBS Browser Source refresh requested in mock mode.', {
      sourceName,
    });
  },
};
