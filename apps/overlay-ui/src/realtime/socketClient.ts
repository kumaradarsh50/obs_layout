import { io, type Socket } from 'socket.io-client';
import type { OverlayState } from '../types/overlay';

export type OverlayRole = 'control' | 'scene';

type OverlayHelloPayload = {
  role: OverlayRole;
  sourceId: string;
  state: OverlayState;
};

type OverlayUpdatePayload = {
  sourceId: string;
  state: OverlayState;
};

type ServerToClientEvents = {
  'overlay:state': (state: OverlayState) => void;
  'overlay:connected-clients': (count: number) => void;
};

type ClientToServerEvents = {
  'overlay:hello': (payload: OverlayHelloPayload) => void;
  'overlay:update': (payload: OverlayUpdatePayload) => void;
  'overlay:get': () => void;
};

export type OverlaySocket = Socket<ServerToClientEvents, ClientToServerEvents>;

export const OVERLAY_SOCKET_URL =
  import.meta.env.VITE_OVERLAY_SOCKET_URL ?? 'http://localhost:5174';

export function getOverlayRole(): OverlayRole {
  return window.location.pathname === '/control' ? 'control' : 'scene';
}

export function createOverlaySocket(): OverlaySocket {
  return io(OVERLAY_SOCKET_URL, {
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 400,
    reconnectionDelayMax: 2200,
    timeout: 1400,
    transports: ['websocket', 'polling'],
  });
}
