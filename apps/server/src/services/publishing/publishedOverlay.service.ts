import path from 'node:path';
import { env } from '../../config/env.js';
import { paths } from '../../config/paths.js';
import { subscriptionService } from '../billing/subscription.service.js';
import type { OverlayConfig } from '../../types/overlay.types.js';
import { DEFAULT_PUBLIC_OVERLAY_SLUG, SOCKET_EVENTS, type PublishedOverlay } from '@miss-evil/shared';
import { ensureDir, pathExists, readJsonFile, writeJsonFile } from '../../utils/fileSystem.js';
import { ensureLocalSaasRecords, getPrisma, withOptionalDatabase } from '../../repositories/prisma.repository.js';
import { realtimeHub } from '../realtime/realtime.service.js';

const defaultSlug = DEFAULT_PUBLIC_OVERLAY_SLUG;

function getPublishedOverlayFile(slug = defaultSlug) {
  return path.join(paths.publishedDataDir, `${slug}.json`);
}

function getPublicUrl(slug: string) {
  return `${env.publicBaseUrl.replace(/\/+$/, '')}/overlay/${slug}/starting`;
}

async function readExistingPublishedOverlay(slug = defaultSlug) {
  const filePath = getPublishedOverlayFile(slug);

  if (!(await pathExists(filePath))) {
    return null;
  }

  return readJsonFile<PublishedOverlay | null>(filePath, null);
}

export const publishedOverlayService = {
  async publish(config: OverlayConfig, overlayId = 'overlay_main') {
    subscriptionService.assertCanPublish();

    const slug = defaultSlug;
    const existing = await readExistingPublishedOverlay(slug);
    const version = (existing?.version ?? 0) + 1;
    const now = new Date().toISOString();

    const publishedOverlay: PublishedOverlay = {
      id: existing?.id ?? 'published_miss_evil_live',
      overlayId,
      slug,
      publicUrl: getPublicUrl(slug),
      version,
      isActive: true,
      config,
      publishedAt: now,
    };

    await ensureDir(paths.publishedDataDir);
    await writeJsonFile(getPublishedOverlayFile(slug), publishedOverlay);

    await withOptionalDatabase('publish overlay', async () => {
      const prisma = getPrisma();
      await ensureLocalSaasRecords(config);
      await prisma.publishedOverlay.upsert({
        where: { slug },
        update: {
          config: config as object,
          isActive: true,
          publishedAt: new Date(now),
          version,
        },
        create: {
          id: publishedOverlay.id,
          overlayId,
          slug,
          config: config as object,
          isActive: true,
          publishedAt: new Date(now),
          version,
        },
      });
    });

    realtimeHub.emit({
      type: SOCKET_EVENTS.overlayPublished,
      publishedOverlay,
    });

    return publishedOverlay;
  },

  async getPublicOverlay(slug = defaultSlug) {
    const fileBacked = await readExistingPublishedOverlay(slug);

    if (fileBacked) {
      return fileBacked;
    }

    const databaseOverlay = await withOptionalDatabase('read public overlay', async () => {
      const prisma = getPrisma();
      const row = await prisma.publishedOverlay.findUnique({
        where: { slug },
      });

      if (!row) {
        return null;
      }

      return {
        id: row.id,
        overlayId: row.overlayId,
        slug: row.slug,
        publicUrl: getPublicUrl(row.slug),
        version: row.version,
        isActive: row.isActive,
        config: row.config as OverlayConfig,
        publishedAt: row.publishedAt.toISOString(),
      } satisfies PublishedOverlay;
    });

    return databaseOverlay;
  },
};
