import { beforeEach, describe, expect, it, vi } from 'vitest';
import { SOCKET_EVENTS } from '@miss-evil/shared';
import { connectConfigRealtime, connectOverlayRealtime } from './realtimeClient';
import { io } from 'socket.io-client';

const socketMock = vi.hoisted(() => ({
  disconnect: vi.fn(),
  emit: vi.fn(),
  off: vi.fn(),
  on: vi.fn(),
}));

vi.mock('socket.io-client', () => ({
  io: vi.fn(() => socketMock),
}));

describe('realtimeClient', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('disconnects and removes public overlay socket handlers', () => {
    const onOverlayUpdate = vi.fn();
    const disconnect = connectOverlayRealtime('miss-evil-live', onOverlayUpdate);

    disconnect();

    expect(io).toHaveBeenCalledWith(
      'http://127.0.0.1:3001',
      expect.objectContaining({
        query: { publishSlug: 'miss-evil-live' },
        transports: ['websocket'],
      }),
    );
    expect(socketMock.off).toHaveBeenCalledWith('connect');
    expect(socketMock.off).toHaveBeenCalledWith(
      SOCKET_EVENTS.overlayUpdate,
      onOverlayUpdate,
    );
    expect(socketMock.disconnect).toHaveBeenCalledTimes(1);
  });

  it('disconnects and removes dashboard config socket handlers', () => {
    const onConfigSaved = vi.fn();
    const onOverlayPublished = vi.fn();
    const onAssetReplaced = vi.fn();
    const disconnect = connectConfigRealtime({
      onAssetReplaced,
      onConfigSaved,
      onOverlayPublished,
    });

    disconnect();

    expect(socketMock.off).toHaveBeenCalledWith(
      SOCKET_EVENTS.overlayConfigSaved,
      onConfigSaved,
    );
    expect(socketMock.off).toHaveBeenCalledWith(
      SOCKET_EVENTS.overlayPublished,
      onOverlayPublished,
    );
    expect(socketMock.off).toHaveBeenCalledWith(
      SOCKET_EVENTS.assetReplaced,
      onAssetReplaced,
    );
    expect(socketMock.disconnect).toHaveBeenCalledTimes(1);
  });
});
