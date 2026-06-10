export const SCREEN_IDS = ['starting', 'live', 'brb', 'ending'] as const;

export const ASSET_TYPES = ['background', 'qr'] as const;

export const DEFAULT_PUBLIC_OVERLAY_SLUG = 'miss-evil-live';

export const SOCKET_EVENTS = {
  assetReplaced: 'asset:replaced',
  overlayConfigSaved: 'overlay-config:saved',
  overlayJoin: 'overlay:join',
  overlayPublished: 'overlay:published',
  overlayUpdate: 'overlay:update',
} as const;

export const PLAN_CODES = ['free', 'pro', 'creator'] as const;

export const PLAN_LIMITS = {
  free: {
    maxProjects: 1,
    maxOverlays: 1,
    canPublish: true,
    canUseRealtime: true,
  },
  pro: {
    maxProjects: 5,
    maxOverlays: 10,
    canPublish: true,
    canUseRealtime: true,
  },
  creator: {
    maxProjects: 25,
    maxOverlays: 50,
    canPublish: true,
    canUseRealtime: true,
  },
} as const;
