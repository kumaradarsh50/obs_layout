import {
  DEFAULT_OVERLAY_STATE,
  normalizeOverlayState,
  OVERLAY_STORAGE_KEY,
} from '../config/overlayState';
import type { OverlayState } from '../types/overlay';

export function readOverlayStateFromStorage(): OverlayState {
  if (typeof window === 'undefined') {
    return DEFAULT_OVERLAY_STATE;
  }

  try {
    const storedState = window.localStorage.getItem(OVERLAY_STORAGE_KEY);
    return storedState
      ? normalizeOverlayState(JSON.parse(storedState))
      : DEFAULT_OVERLAY_STATE;
  } catch {
    return DEFAULT_OVERLAY_STATE;
  }
}

export function writeOverlayStateToStorage(state: OverlayState) {
  window.localStorage.setItem(OVERLAY_STORAGE_KEY, JSON.stringify(state));
}

export function isOverlayStorageEvent(event: StorageEvent) {
  return event.key === OVERLAY_STORAGE_KEY;
}
