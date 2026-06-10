import { defaultUser } from '../data/defaultUser.js';
import { subscriptionService } from './billing/subscription.service.js';

export const sessionService = {
  async getCurrentUser() {
    return {
      user: defaultUser,
      workspace: {
        id: 'workspace_missevil',
        name: 'MissEVIL Live',
        ownerUserId: defaultUser.id,
      },
      project: {
        id: 'project_obs_overlay',
        name: 'OBS Overlay',
        workspaceId: 'workspace_missevil',
      },
      subscription: subscriptionService.getMockSubscription(),
      plan: subscriptionService.getCurrentPlan(),
    };
  },
};
