import { Router } from 'express';
import {
  getPublicOverlay,
  publishOverlay,
} from '../controllers/publishedOverlay.controller.js';
import { requirePublishAccess } from '../middleware/planLimits.middleware.js';

export const publishedOverlayRouter = Router();

publishedOverlayRouter.post('/publish', requirePublishAccess, publishOverlay);
publishedOverlayRouter.get('/public/:slug', getPublicOverlay);
