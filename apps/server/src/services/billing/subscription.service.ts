import { HttpError } from '../../types/api.types.js';
import { PLAN_LIMITS } from '@miss-evil/shared';
import type { PlanCode, SubscriptionPlan } from '@miss-evil/shared';

export const subscriptionPlans: Record<PlanCode, SubscriptionPlan> = {
  free: {
    code: 'free',
    name: 'Free',
    ...PLAN_LIMITS.free,
    priceLabel: 'Local mock',
  },
  pro: {
    code: 'pro',
    name: 'Pro',
    ...PLAN_LIMITS.pro,
    priceLabel: 'Stripe-ready',
  },
  creator: {
    code: 'creator',
    name: 'Creator',
    ...PLAN_LIMITS.creator,
    priceLabel: 'Stripe-ready',
  },
};

export const subscriptionService = {
  getPlans() {
    return Object.values(subscriptionPlans);
  },

  getMockSubscription() {
    return {
      id: 'subscription_mock_admin',
      planCode: 'free' as const,
      status: 'mock_active' as const,
      workspaceId: 'workspace_missevil',
    };
  },

  getCurrentPlan() {
    return subscriptionPlans.free;
  },

  assertCanPublish() {
    const plan = subscriptionService.getCurrentPlan();

    if (!plan.canPublish) {
      throw new HttpError(403, 'Your current plan does not allow publishing overlays.');
    }
  },
};
