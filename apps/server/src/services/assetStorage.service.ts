import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { paths } from '../config/paths.js';
import { HttpError } from '../types/api.types.js';
import type { AssetType, ScreenId } from '../types/overlay.types.js';
import {
  copyFileIfExists,
  ensureDir,
} from '../utils/fileSystem.js';
import { resolveInside, toPublicAssetPath } from '../utils/pathSafety.js';
import { realtimeHub } from './realtime/realtime.service.js';
import { SOCKET_EVENTS } from '@miss-evil/shared';

type AssetTarget = {
  segments: string[];
};

type ReplaceAssetInput = {
  assetType: AssetType;
  file: Express.Multer.File;
  screenId: ScreenId;
};

const assetTargets: Record<ScreenId, Partial<Record<AssetType, AssetTarget>>> = {
  starting: {
    background: { segments: ['starting', 'bg-cinematic.png'] },
  },
  live: {
    background: { segments: ['live', 'live-bg.png'] },
    qr: { segments: ['live', 'qr-placeholder.png'] },
  },
  brb: {
    background: { segments: ['brb', 'brb-bg.png'] },
  },
  ending: {
    background: { segments: ['ending', 'ending-bg.png'] },
  },
};

function timestampForFileName(date = new Date()) {
  return date.toISOString().replace(/[:.]/g, '-');
}

function getTargetPath(screenId: ScreenId, assetType: AssetType) {
  const target = assetTargets[screenId]?.[assetType];

  if (!target) {
    throw new HttpError(400, `${assetType} is not supported for ${screenId}.`);
  }

  return resolveInside(paths.assetsRoot, ...target.segments);
}

async function backupExistingAsset(
  targetPath: string,
  screenId: ScreenId,
  assetType: AssetType,
) {
  const backupFileName = `${timestampForFileName()}-${screenId}-${assetType}.png`;
  const backupPath = resolveInside(paths.backupsDir, backupFileName);
  const copied = await copyFileIfExists(targetPath, backupPath);

  return copied ? toPublicAssetPath(paths.assetsRoot, backupPath) : null;
}

export const assetStorageService = {
  async replaceAsset({ assetType, file, screenId }: ReplaceAssetInput) {
    const targetPath = getTargetPath(screenId, assetType);
    const metadata = await sharp(file.buffer).metadata();

    if (!metadata.width || !metadata.height || !metadata.format) {
      throw new HttpError(400, 'Uploaded image metadata could not be read.');
    }

    if (!['png', 'jpeg', 'webp'].includes(metadata.format)) {
      throw new HttpError(400, 'Only PNG, JPG, JPEG, and WEBP image uploads are allowed.');
    }

    const warnings: string[] = [];

    if (
      assetType === 'background' &&
      (metadata.width !== 1920 || metadata.height !== 1080)
    ) {
      warnings.push('Recommended background dimensions are 1920x1080.');
    }

    await ensureDir(path.dirname(targetPath));
    await ensureDir(paths.backupsDir);

    const backupPath = await backupExistingAsset(targetPath, screenId, assetType);
    const outputBuffer = await sharp(file.buffer).png({ compressionLevel: 9 }).toBuffer();

    await fs.writeFile(targetPath, outputBuffer, {
      flag: 'w',
      mode: 0o644,
    });

    const assetPath = toPublicAssetPath(paths.assetsRoot, targetPath);
    const cacheBust = Date.now();
    const updatedAt = new Date(cacheBust).toISOString();

    realtimeHub.emit({
      type: SOCKET_EVENTS.assetReplaced,
      assetPath,
      screenId,
      assetType,
      version: cacheBust,
    });

    return {
      assetPath,
      cacheBust,
      cacheBustedPath: `${assetPath}?v=${cacheBust}`,
      metadata: {
        assetType,
        backupPath,
        fileName: file.originalname,
        format: metadata.format,
        height: metadata.height,
        inputMimeType: file.mimetype,
        originalSizeBytes: file.size,
        outputSizeBytes: outputBuffer.byteLength,
        screenId,
        targetPath: assetPath,
        updatedAt,
        warnings,
        width: metadata.width,
      },
      version: cacheBust,
    };
  },
};
