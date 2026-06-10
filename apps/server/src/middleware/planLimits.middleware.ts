import type { RequestHandler } from 'express';
import { subscriptionService } from '../services/billing/subscription.service.js';

export const requirePublishAccess: RequestHandler = (_request, _response, next) => {
  try {
    subscriptionService.assertCanPublish();
    next();
  } catch (error) {
    next(error);
  }
};
