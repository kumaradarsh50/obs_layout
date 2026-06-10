import { Router } from 'express';
import { assetsRouter } from './assets.routes.js';
import { billingRouter } from './billing.routes.js';
import { healthRouter } from './health.routes.js';
import { overlayConfigRouter } from './overlayConfig.routes.js';
import { overlayDataRouter } from './overlayData.routes.js';
import { publishedOverlayRouter } from './publishedOverlay.routes.js';
import { sessionRouter } from './session.routes.js';

export const apiRouter = Router();

apiRouter.use('/health', healthRouter);
apiRouter.use('/session', sessionRouter);
apiRouter.use('/overlay-config', overlayConfigRouter);
apiRouter.use('/overlay-data', overlayDataRouter);
apiRouter.use('/assets', assetsRouter);
apiRouter.use('/billing', billingRouter);
apiRouter.use('/overlays', publishedOverlayRouter);
