import { PrismaClient } from '@prisma/client';
import { defaultOverlayConfig } from '../src/data/defaultOverlayConfig.js';

const prisma = new PrismaClient();

async function main() {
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

  const user = await prisma.user.upsert({
    where: { email: 'admin@missevil.local' },
    update: {},
    create: {
      id: 'admin',
      email: 'admin@missevil.local',
      name: 'MissEVIL Admin',
      role: 'admin',
    },
  });

  const workspace = await prisma.workspace.upsert({
    where: { id: 'workspace_missevil' },
    update: {},
    create: {
      id: 'workspace_missevil',
      name: 'MissEVIL Live',
      ownerUserId: user.id,
    },
  });

  await prisma.subscription.upsert({
    where: { workspaceId: workspace.id },
    update: { planId: free.id, status: 'mock_active' },
    create: {
      workspaceId: workspace.id,
      planId: free.id,
      status: 'mock_active',
      provider: 'mock',
    },
  });

  const project = await prisma.project.upsert({
    where: { id: 'project_obs_overlay' },
    update: {},
    create: {
      id: 'project_obs_overlay',
      name: 'OBS Overlay',
      workspaceId: workspace.id,
    },
  });

  const overlay = await prisma.overlay.upsert({
    where: { id: 'overlay_main' },
    update: { config: defaultOverlayConfig },
    create: {
      id: 'overlay_main',
      name: 'MissEVIL Live Overlay',
      projectId: project.id,
      config: defaultOverlayConfig,
    },
  });

  for (const screen of Object.values(defaultOverlayConfig.screens)) {
    await prisma.overlayScreen.upsert({
      where: {
        overlayId_screenId: {
          overlayId: overlay.id,
          screenId: screen.id,
        },
      },
      update: { config: screen, name: screen.name, route: screen.route },
      create: {
        overlayId: overlay.id,
        screenId: screen.id,
        name: screen.name,
        route: screen.route,
        config: screen,
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
