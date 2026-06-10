import { paths, resolveUserOverlayConfigFile } from '../config/paths.js';
import { defaultUser } from '../data/defaultUser.js';
import { defaultOverlayConfig } from '../data/defaultOverlayConfig.js';
import { HttpError } from '../types/api.types.js';
import type { OverlayConfig } from '../types/overlay.types.js';
import { pathExists, readJsonFile, writeJsonFile } from '../utils/fileSystem.js';
import { ensureLocalSaasRecords, withOptionalDatabase } from '../repositories/prisma.repository.js';
import { realtimeHub } from './realtime/realtime.service.js';
import { SOCKET_EVENTS } from '@miss-evil/shared';

function cloneConfig(config: OverlayConfig): OverlayConfig {
  return JSON.parse(JSON.stringify(config)) as OverlayConfig;
}

const configWriteQueues = new Map<string, Promise<void>>();

async function writeUserConfigInOrder(userId: string, config: OverlayConfig) {
  const filePath = resolveUserOverlayConfigFile(userId);
  const previousWrite = configWriteQueues.get(userId) ?? Promise.resolve();
  const nextWrite = previousWrite
    .catch(() => {
      // Keep the queue alive even if an earlier save failed.
    })
    .then(() => writeJsonFile(filePath, config));

  configWriteQueues.set(userId, nextWrite);

  try {
    await nextWrite;
  } finally {
    if (configWriteQueues.get(userId) === nextWrite) {
      configWriteQueues.delete(userId);
    }
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function validateOverlayConfig(value: unknown): asserts value is OverlayConfig {
  if (!isRecord(value)) {
    throw new HttpError(400, 'Overlay config must be an object.');
  }

  const screens = value.screens;

  if (!isRecord(screens)) {
    throw new HttpError(400, 'Overlay config is missing screens.');
  }

  for (const screenId of ['starting', 'live', 'brb', 'ending']) {
    const screenConfig = screens[screenId];

    if (!isRecord(screenConfig)) {
      throw new HttpError(400, `Overlay config is missing ${screenId}.`);
    }

    if (screenConfig.id !== screenId) {
      throw new HttpError(400, `${screenId} config has an invalid id.`);
    }
  }
}

function sanitizeUserId(userId: string | undefined) {
  const candidate = (userId ?? defaultUser.id).trim() || defaultUser.id;

  if (!/^[a-zA-Z0-9_-]+$/.test(candidate)) {
    throw new HttpError(400, 'User id must only contain letters, numbers, _ or -.');
  }

  return candidate;
}

async function getUserConfigFile(userId: string) {
  return resolveUserOverlayConfigFile(userId);
}

async function readInitialConfig(userId: string) {
  const userConfigFile = await getUserConfigFile(userId);

  if (await pathExists(userConfigFile)) {
    return readJsonFile<OverlayConfig>(
      userConfigFile,
      cloneConfig(defaultOverlayConfig),
    );
  }

  const legacyConfig = await readJsonFile<OverlayConfig>(
    paths.overlayConfigFile,
    cloneConfig(defaultOverlayConfig),
  );

  await writeJsonFile(userConfigFile, legacyConfig);
  return legacyConfig;
}

export const overlayConfigService = {
  async getConfig(userId?: string) {
    const safeUserId = sanitizeUserId(userId);
    return readInitialConfig(safeUserId);
  },

  async saveConfig(config: unknown, userId?: string) {
    validateOverlayConfig(config);
    const safeUserId = sanitizeUserId(userId);
    await writeUserConfigInOrder(safeUserId, config);
    await withOptionalDatabase('sync overlay config', async () => {
      await ensureLocalSaasRecords(config);
    });
    realtimeHub.emit({
      type: SOCKET_EVENTS.overlayConfigSaved,
      config,
      userId: safeUserId,
    });
    return config;
  },

  async resetConfig(userId?: string) {
    const config = cloneConfig(defaultOverlayConfig);
    const safeUserId = sanitizeUserId(userId);
    await writeUserConfigInOrder(safeUserId, config);
    return config;
  },
};
