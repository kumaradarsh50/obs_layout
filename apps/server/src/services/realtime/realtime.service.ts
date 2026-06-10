import type { Server as HttpServer } from 'node:http';
import { Server as SocketServer } from 'socket.io';
import { SOCKET_EVENTS } from '@miss-evil/shared';
import { logger } from '../../utils/logger.js';
import type { OverlayConfig } from '../../types/overlay.types.js';
import type { PublishedOverlay } from '@miss-evil/shared';

type OverlayEventPayload =
  | {
      type: typeof SOCKET_EVENTS.overlayConfigSaved;
      config: OverlayConfig;
      userId: string;
    }
  | {
      type: typeof SOCKET_EVENTS.overlayPublished;
      publishedOverlay: PublishedOverlay;
    }
  | {
      type: typeof SOCKET_EVENTS.assetReplaced;
      assetPath: string;
      screenId: string;
      assetType: string;
      version: number;
    };

class RealtimeHub {
  private io: SocketServer | null = null;

  attach(server: HttpServer) {
    if (this.io) {
      logger.info('Realtime overlay socket server already attached.');
      return;
    }

    this.io = new SocketServer(server, {
      cors: {
        origin: true,
        methods: ['GET', 'POST'],
      },
    });

    this.io.on('connection', (socket) => {
      const publishSlug = String(socket.handshake.query.publishSlug ?? '');

      if (publishSlug) {
        socket.join(`overlay:${publishSlug}`);
      }

      socket.on(SOCKET_EVENTS.overlayJoin, (slug: string) => {
        if (slug) {
          socket.join(`overlay:${slug}`);
        }
      });
    });

    logger.info('Realtime overlay socket server attached.');
  }

  close() {
    if (!this.io) {
      return;
    }

    this.io.close();
    this.io = null;
    logger.info('Realtime overlay socket server stopped.');
  }

  emit(payload: OverlayEventPayload) {
    if (!this.io) {
      return;
    }

    this.io.emit(payload.type, payload);

    if (payload.type === SOCKET_EVENTS.overlayPublished) {
      this.io
        .to(`overlay:${payload.publishedOverlay.slug}`)
        .emit(SOCKET_EVENTS.overlayUpdate, payload);
    }
  }
}

export const realtimeHub = new RealtimeHub();
