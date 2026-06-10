import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { env } from '../config/env.js';
import { defaultOverlayConfig } from '../data/defaultOverlayConfig.js';
import { logger } from '../utils/logger.js';
import type { OverlayConfig } from '../types/overlay.types.js';

const globalForPrisma = globalThis as unknown as {
  missEvilPrisma?: PrismaClient;
};

function getDatabaseUrl() {
  return (
    env.databaseUrl ??
    'postgresql://miss_evil:miss_evil_local@localhost:5432/miss_evil_overlay?schema=public'
  );
}

export function getPrisma() {
  if (!globalForPrisma.missEvilPrisma) {
    const adapter = new PrismaPg(getDatabaseUrl());
    globalForPrisma.missEvilPrisma = new PrismaClient({
      adapter,
      log: ['warn', 'error'],
    });
  }

  return globalForPrisma.missEvilPrisma;
}

export async function ensureLocalSaasRecords(config: OverlayConfig = defaultOverlayConfig) {
  const prisma = getPrisma();
  const free = await prisma.plan.upsert({
    where: { code: 'free' },
    update: {},
    create: {
      code: 'free',
      name: 'Free',
      priceLabel: 'Local mock',
      maxProjects: 1,
      maxOverlays: 1,
      canPublish: true,
      canUseRealtime: true,
    },
  });

  await prisma.plan.upsert({
    where: { code: 'pro' },
    update: {},
    create: {
      code: 'pro',
      name: 'Pro',
      priceLabel: 'Stripe-ready',
      maxProjects: 5,
      maxOverlays: 10,
      canPublish: true,
      canUseRealtime: true,
    },
  });

  await prisma.plan.upsert({
    where: { code: 'creator' },
    update: {},
    create: {
      code: 'creator',
      name: 'Creator',
      priceLabel: 'Stripe-ready',
      maxProjects: 25,
      maxOverlays: 50,
      canPublish: true,
      canUseRealtime: true,
    },
  });

  await prisma.user.upsert({
    where: { email: 'admin@missevil.local' },
    update: {},
    create: {
      id: 'admin',
      email: 'admin@missevil.local',
      name: 'MissEVIL Admin',
      role: 'admin',
    },
  });

  await prisma.workspace.upsert({
    where: { id: 'workspace_missevil' },
    update: {},
    create: {
      id: 'workspace_missevil',
      name: 'MissEVIL Live',
      ownerUserId: 'admin',
    },
  });

  await prisma.subscription.upsert({
    where: { workspaceId: 'workspace_missevil' },
    update: {
      planId: free.id,
      status: 'mock_active',
    },
    create: {
      workspaceId: 'workspace_missevil',
      planId: free.id,
      status: 'mock_active',
      provider: 'mock',
    },
  });

  await prisma.project.upsert({
    where: { id: 'project_obs_overlay' },
    update: {},
    create: {
      id: 'project_obs_overlay',
      name: 'OBS Overlay',
      workspaceId: 'workspace_missevil',
    },
  });

  await prisma.overlay.upsert({
    where: { id: 'overlay_main' },
    update: { config: config as object },
    create: {
      id: 'overlay_main',
      name: 'MissEVIL Live Overlay',
      projectId: 'project_obs_overlay',
      config: config as object,
    },
  });
}

export async function withOptionalDatabase<T>(
  actionName: string,
  action: () => Promise<T>,
) {
  try {
    return await action();
  } catch (error) {
    logger.warn(`Database action skipped: ${actionName}`, {
      message: error instanceof Error ? error.message : String(error),
    });
    return null;
  }
}
