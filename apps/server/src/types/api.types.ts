export type ApiErrorResponse = {
  ok: false;
  error: string;
};

export type HealthResponse = {
  ok: true;
  service: 'miss-evil-overlay-server';
};

export type OverlayUserRole = 'admin' | 'member' | 'viewer';

export type OverlayUser = {
  id: string;
  email: string;
  name: string;
  role: OverlayUserRole;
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
  subscription: {
    id: string;
    planCode: 'free' | 'pro' | 'creator';
    status: 'mock_active' | 'trialing' | 'active' | 'past_due' | 'canceled';
    workspaceId: string;
  };
  plan: {
    code: 'free' | 'pro' | 'creator';
    name: string;
    maxProjects: number;
    maxOverlays: number;
    canPublish: boolean;
    canUseRealtime: boolean;
    priceLabel: string;
  };
};

export type ReplaceAssetResponse = {
  ok: true;
  success: true;
  assetPath: string;
  cacheBust: number;
  cacheBustedPath: string;
  metadata: {
    assetType: string;
    backupPath: string | null;
    fileName: string;
    format: string;
    height: number;
    inputMimeType: string;
    originalSizeBytes: number;
    outputSizeBytes: number;
    screenId: string;
    targetPath: string;
    updatedAt: string;
    warnings: string[];
    width: number;
  };
  version: number;
};

export class HttpError extends Error {
  readonly statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
  }
}
