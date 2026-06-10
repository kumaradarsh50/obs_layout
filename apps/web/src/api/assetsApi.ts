import { httpClient } from './httpClient';
import type { ReplaceAssetResponse } from '../types/api.types';
import type { AssetType, ScreenId } from '../types/overlay.types';

export async function replaceAsset(
  screenId: ScreenId,
  assetType: AssetType,
  file: File,
) {
  const formData = new FormData();
  formData.append('screenId', screenId);
  formData.append('assetType', assetType);
  formData.append('file', file);

  const response = await httpClient.post<ReplaceAssetResponse>(
    '/assets/replace',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    },
  );

  return response.data;
}
