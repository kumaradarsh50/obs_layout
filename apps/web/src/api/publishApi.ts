import { httpClient } from './httpClient';
import type {
  PublicOverlayResponse,
  PublishOverlayResponse,
} from '../types/api.types';
import type { OverlayConfig } from '../types/overlay.types';

export async function publishOverlay(config: OverlayConfig) {
  const response = await httpClient.post<PublishOverlayResponse>('/overlays/publish', {
    config,
    overlayId: 'overlay_main',
  });

  return response.data.publishedOverlay;
}

export async function getPublicOverlay(slug: string) {
  const response = await httpClient.get<PublicOverlayResponse>(
    `/overlays/public/${encodeURIComponent(slug)}`,
  );

  return response.data.publishedOverlay;
}
