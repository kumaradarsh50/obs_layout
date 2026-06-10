import fs from 'node:fs/promises';
import path from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { resolveUserOverlayConfigFile } from '../config/paths.js';
import { defaultOverlayConfig } from '../data/defaultOverlayConfig.js';
import { HttpError } from '../types/api.types.js';
import type { OverlayConfig } from '../types/overlay.types.js';

vi.mock('../repositories/prisma.repository.js', () => ({
  ensureLocalSaasRecords: vi.fn(),
  withOptionalDatabase: vi.fn(),
}));

vi.mock('./realtime/realtime.service.js', () => ({
  realtimeHub: {
    emit: vi.fn(),
  },
}));

const testUserId = 'vitest_overlay_config';

function cloneConfig(config: OverlayConfig): OverlayConfig {
  return JSON.parse(JSON.stringify(config)) as OverlayConfig;
}

async function removeTestConfig() {
  const configFile = resolveUserOverlayConfigFile(testUserId);
  await fs.rm(path.dirname(configFile), { force: true, recursive: true });
}

describe('overlayConfigService', () => {
  afterEach(async () => {
    await removeTestConfig();
  });

  it('persists and reloads a user overlay config from disk', async () => {
    const { overlayConfigService } = await import('./overlayConfig.service.js');
    const nextConfig = cloneConfig(defaultOverlayConfig);

    nextConfig.selectedScreenId = 'live';
    nextConfig.screens.live.dynamicFields.latestSubscriber.value =
      'VitestSubscriber';

    await overlayConfigService.saveConfig(nextConfig, testUserId);
    const loadedConfig = await overlayConfigService.getConfig(testUserId);

    expect(loadedConfig.selectedScreenId).toBe('live');
    expect(loadedConfig.screens.live.dynamicFields.latestSubscriber.value).toBe(
      'VitestSubscriber',
    );
  });

  it('rejects malformed screen configs before writing', async () => {
    const { overlayConfigService } = await import('./overlayConfig.service.js');
    const invalidConfig = cloneConfig(defaultOverlayConfig);

    invalidConfig.screens.live.id = 'starting';

    await expect(
      overlayConfigService.saveConfig(invalidConfig, testUserId),
    ).rejects.toMatchObject<HttpError>({
      statusCode: 400,
    });
  });

  it('serializes rapid config saves for the same user', async () => {
    const { overlayConfigService } = await import('./overlayConfig.service.js');
    const firstConfig = cloneConfig(defaultOverlayConfig);
    const secondConfig = cloneConfig(defaultOverlayConfig);

    firstConfig.screens.live.dynamicFields.targetGoal.value = '1 / 200';
    secondConfig.screens.live.dynamicFields.targetGoal.value = '2 / 200';

    await Promise.all([
      overlayConfigService.saveConfig(firstConfig, testUserId),
      overlayConfigService.saveConfig(secondConfig, testUserId),
    ]);

    const loadedConfig = await overlayConfigService.getConfig(testUserId);

    expect(loadedConfig.screens.live.dynamicFields.targetGoal.value).toBe(
      '2 / 200',
    );
  });
});
