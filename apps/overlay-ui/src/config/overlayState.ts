import overlayDefaults from '../../../../packages/overlay-config/overlay-defaults.json';
import type { OverlayState } from '../types/overlay';

export const OVERLAY_STORAGE_KEY = 'miss-evil-live-overlay-state';

const stringFields = [
  'streamTitle',
  'startingText',
  'brbText',
  'endingText',
  'latestSubscriber',
  'latestDonation',
  'topDonor',
  'currentViewers',
  'socialHandle',
] satisfies Array<keyof OverlayState>;

export const DEFAULT_OVERLAY_STATE = normalizeOverlayState(
  overlayDefaults as Partial<OverlayState>,
);

export function normalizeOverlayState(
  state: Partial<OverlayState> | null | undefined,
): OverlayState {
  const baseState = overlayDefaults as OverlayState;
  const nextState = { ...baseState, ...state };

  for (const field of stringFields) {
    nextState[field] = String(nextState[field] ?? baseState[field]);
  }

  nextState.countdownMinutes = Math.max(
    1,
    Number.parseInt(String(nextState.countdownMinutes), 10) ||
      baseState.countdownMinutes,
  );
  nextState.reducedMotion = Boolean(nextState.reducedMotion);

  return nextState;
}

export function areOverlayStatesEqual(left: OverlayState, right: OverlayState) {
  return JSON.stringify(left) === JSON.stringify(right);
}
