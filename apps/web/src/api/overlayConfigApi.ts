import { httpClient } from './httpClient';
import type { OverlayConfigResponse } from '../types/api.types';
import type { OverlayConfig } from '../types/overlay.types';

type OverlayConfigRequestOptions = {
  userId?: string;
};

export async function getOverlayConfig(options: OverlayConfigRequestOptions = {}) {
  const response = await httpClient.get<OverlayConfigResponse>('/overlay-config', {
    params: options.userId ? { userId: options.userId } : undefined,
  });
  return response.data;
}

export async function saveOverlayConfig(
  config: OverlayConfig,
  options: OverlayConfigRequestOptions = {},
) {
  const response = await httpClient.put<OverlayConfigResponse>(
    '/overlay-config',
    config,
    {
      params: options.userId ? { userId: options.userId } : undefined,
    },
  );
  return response.data;
}
