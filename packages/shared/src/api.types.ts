import type { AssetType, OverlayConfig, ScreenId } from './overlay.types.js';

export type UserRole = 'admin' | 'member' | 'viewer';

export type PlanCode = 'free' | 'pro' | 'creator';

export type OverlayUser = {
  id: string;
  email: string;
  name: string;
  role: UserRole;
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
  code: PlanCode;
  name: string;
  maxProjects: number;
  maxOverlays: number;
  canPublish: boolean;
  canUseRealtime: boolean;
  priceLabel: string;
};

export type Subscription = {
  id: string;
  planCode: PlanCode;
  status: 'mock_active' | 'trialing' | 'active' | 'past_due' | 'canceled';
  workspaceId: string;
};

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

export type HealthResponse = {
  ok: true;
  service: 'miss-evil-overlay-server';
};

export type SessionResponse = {
  user: OverlayUser;
  workspace: Workspace;
  project: Project;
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

export type PublishOverlayRequest = {
  config: OverlayConfig;
  overlayId?: string;
};

export type PublishOverlayResponse = {
  ok: true;
  publishedOverlay: PublishedOverlay;
};

export type PublicOverlayResponse = {
  ok: true;
  publishedOverlay: PublishedOverlay;
};

export class HttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}
