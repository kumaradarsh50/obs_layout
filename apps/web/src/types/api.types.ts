import type { AssetType, OverlayConfig, ScreenId } from './overlay.types';

export type HealthResponse = {
  ok: true;
  service: 'miss-evil-overlay-server';
};

export type OverlayUserRole = 'admin';

export type OverlayUser = {
  id: string;
  email: string;
  name: string;
  role: OverlayUserRole;
};

export type Workspace = {
  id: string;
  name: string;
  ownerUserId: string;
};

export type Project = {
  id: string;
  name: string;
  workspaceId: string;
};

export type SubscriptionPlan = {
  code: 'free' | 'pro' | 'creator';
  name: string;
  maxProjects: number;
  maxOverlays: number;
  canPublish: boolean;
  canUseRealtime: boolean;
  priceLabel: string;
};

export type Subscription = {
  id: string;
  planCode: 'free' | 'pro' | 'creator';
  status: 'mock_active' | 'trialing' | 'active' | 'past_due' | 'canceled';
  workspaceId: string;
};

export type SessionResponse = {
  user: OverlayUser;
  workspace: {
    id: string;
    name: string;
    ownerUserId: string;
  };
  project: {
    id: string;
    name: string;
    workspaceId: string;
  };
  subscription: Subscription;
  plan: SubscriptionPlan;
};

export type ReplaceAssetResponse = {
  ok: true;
  success: true;
  assetPath: string;
  cacheBust: number;
  cacheBustedPath: string;
  metadata: {
    assetType: AssetType;
    backupPath: string | null;
    fileName: string;
    format: string;
    height: number;
    inputMimeType: string;
    originalSizeBytes: number;
    outputSizeBytes: number;
    screenId: ScreenId;
    targetPath: string;
    updatedAt: string;
    warnings: string[];
    width: number;
  };
  version: number;
};

export type OverlayConfigResponse = OverlayConfig;

export type PublishedOverlay = {
  id: string;
  overlayId: string;
  slug: string;
  publicUrl: string;
  version: number;
  isActive: boolean;
  config: OverlayConfig;
  publishedAt: string;
};

export type PublishOverlayResponse = {
  ok: true;
  publishedOverlay: PublishedOverlay;
};

export type PublicOverlayResponse = {
  ok: true;
  publishedOverlay: PublishedOverlay;
};

export type BillingPlansResponse = {
  ok: true;
  plans: SubscriptionPlan[];
  activePlan: SubscriptionPlan;
  subscription: Subscription;
};

export type ApiErrorResponse = {
  ok: false;
  error: string;
};
