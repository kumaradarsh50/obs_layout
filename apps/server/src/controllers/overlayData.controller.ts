import type { RequestHandler } from 'express';
import { overlayDataService } from '../services/overlayData.service.js';

export const getDummyOverlayData: RequestHandler = (_request, response) => {
  response.status(200).json(overlayDataService.getDummyData());
};
