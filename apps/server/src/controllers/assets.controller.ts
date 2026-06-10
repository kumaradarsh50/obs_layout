import type { RequestHandler } from 'express';
import { assetStorageService } from '../services/assetStorage.service.js';
import type { ReplaceAssetResponse } from '../types/api.types.js';
import type { AssetType, ScreenId } from '../types/overlay.types.js';

export const replaceAsset: RequestHandler = async (request, response, next) => {
  try {
    const body = request.body as { assetType: AssetType; screenId: ScreenId };

    if (!request.file) {
      response.status(400).json({ ok: false, error: 'Image file is required.' });
      return;
    }

    const result = await assetStorageService.replaceAsset({
      assetType: body.assetType,
      file: request.file,
      screenId: body.screenId,
    });

    const payload: ReplaceAssetResponse = {
      ok: true,
      success: true,
      ...result,
    };

    response.status(200).json(payload);
  } catch (error) {
    next(error);
  }
};
