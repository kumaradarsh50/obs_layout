import { Router } from 'express';
import { getDummyOverlayData } from '../controllers/overlayData.controller.js';

export const overlayDataRouter = Router();

overlayDataRouter.get('/dummy', getDummyOverlayData);
