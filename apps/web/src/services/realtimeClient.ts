import { io, type Socket } from 'socket.io-client';
import { SOCKET_EVENTS } from '@miss-evil/shared';
import { APP_CONFIG } from '../config/appConfig';
import type { PublishedOverlay } from '../types/api.types';
import type { OverlayConfig } from '../types/overlay.types';

type OverlayUpdateHandler = () => void;

type OverlayConfigSavedPayload = {
  type: typeof SOCKET_EVENTS.overlayConfigSaved;
  config: OverlayConfig;
  userId: string;
};

type OverlayPublishedPayload = {
  type: typeof SOCKET_EVENTS.overlayPublished;
  publishedOverlay: PublishedOverlay;
};

type AssetReplacedPayload = {
  type: typeof SOCKET_EVENTS.assetReplaced;
  assetPath: string;
  screenId: string;
  assetType: string;
  version: number;
};

type ConfigRealtimeHandlers = {
  onAssetReplaced?: (payload: AssetReplacedPayload) => void;
  onConfigSaved?: (payload: OverlayConfigSavedPayload) => void;
  onOverlayPublished?: (payload: OverlayPublishedPayload) => void;
};

function getSocketBaseUrl() {
  const apiUrl = APP_CONFIG.apiBaseUrl || 'http://localhost:3001/api';
  return apiUrl.replace(/\/api\/?$/, '');
}

function createSocket(query?: Record<string, string>) {
  return io(getSocketBaseUrl(), {
    transports: ['websocket'],
    query,
  });
}

export function connectOverlayRealtime(
  publishSlug: string,
  onOverlayUpdate: OverlayUpdateHandler,
) {
  const socket = createSocket({ publishSlug });

  socket.on('connect', () => {
    socket.emit(SOCKET_EVENTS.overlayJoin, publishSlug);
  });

  socket.on(SOCKET_EVENTS.overlayUpdate, onOverlayUpdate);
  socket.on(SOCKET_EVENTS.overlayPublished, onOverlayUpdate);

  return () => {
    socket.disconnect();
  };
}

export function connectConfigRealtime({
  onAssetReplaced,
  onConfigSaved,
  onOverlayPublished,
}: ConfigRealtimeHandlers) {
  const socket: Socket = createSocket();

  if (onConfigSaved) {
    socket.on(SOCKET_EVENTS.overlayConfigSaved, onConfigSaved);
  }

  if (onOverlayPublished) {
    socket.on(SOCKET_EVENTS.overlayPublished, onOverlayPublished);
  }

  if (onAssetReplaced) {
    socket.on(SOCKET_EVENTS.assetReplaced, onAssetReplaced);
  }

  return () => {
    socket.disconnect();
  };
}
