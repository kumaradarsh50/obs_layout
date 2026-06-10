import { Router } from 'express';
import {
  getOverlayConfig,
  putOverlayConfig,
} from '../controllers/overlayConfig.controller.js';

export const overlayConfigRouter = Router();

overlayConfigRouter.get('/', getOverlayConfig);
overlayConfigRouter.put('/', putOverlayConfig);
