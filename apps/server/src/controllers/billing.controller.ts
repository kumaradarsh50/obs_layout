import type { RequestHandler } from 'express';
import { subscriptionService } from '../services/billing/subscription.service.js';

export const getPlans: RequestHandler = (_request, response) => {
  response.status(200).json({
    ok: true,
    plans: subscriptionService.getPlans(),
    activePlan: subscriptionService.getCurrentPlan(),
    subscription: subscriptionService.getMockSubscription(),
  });
};
