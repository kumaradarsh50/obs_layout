import type { RequestHandler } from 'express';
import { ASSET_TYPES, SCREEN_IDS } from '@miss-evil/shared';
import { HttpError } from '../types/api.types.js';
import type { AssetType, ScreenId } from '../types/overlay.types.js';

const allowedScreenIds = new Set<ScreenId>(SCREEN_IDS);
const allowedAssetTypes = new Set<AssetType>(ASSET_TYPES);
const allowedMimeTypes = new Set(['image/png', 'image/jpeg', 'image/webp']);

function readStringField(value: unknown) {
  if (typeof value === 'string') {
    return value;
  }

  if (Array.isArray(value) && typeof value[0] === 'string') {
    return value[0];
  }

  return null;
}

export const validateUploadRequest: RequestHandler = (request, _response, next) => {
  try {
    const body = request.body as Record<string, unknown>;
    const screenId = readStringField(body.screenId);
    const assetType = readStringField(body.assetType);

    if (!screenId || !allowedScreenIds.has(screenId as ScreenId)) {
      throw new HttpError(400, 'Invalid screenId.');
    }

    if (!assetType || !allowedAssetTypes.has(assetType as AssetType)) {
      throw new HttpError(400, 'Invalid assetType.');
    }

    if (!request.file) {
      throw new HttpError(400, 'Image file is required.');
    }

    if (!allowedMimeTypes.has(request.file.mimetype)) {
      throw new HttpError(400, 'Only PNG, JPG, JPEG, and WEBP image uploads are allowed.');
    }

    next();
  } catch (error) {
    next(error);
  }
};
