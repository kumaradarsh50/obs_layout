import { readFileSync } from 'node:fs';

const defaultsUrl = new URL(
  '../../../packages/overlay-config/overlay-defaults.json',
  import.meta.url,
);

export const DEFAULT_OVERLAY_STATE = JSON.parse(readFileSync(defaultsUrl, 'utf8'));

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
];

export function normalizeOverlayState(state) {
  const nextState = {
    ...DEFAULT_OVERLAY_STATE,
    ...(state ?? {}),
  };

  for (const field of stringFields) {
    nextState[field] = String(nextState[field] ?? DEFAULT_OVERLAY_STATE[field]);
  }

  nextState.countdownMinutes = Math.max(
    1,
    Number.parseInt(String(nextState.countdownMinutes), 10) ||
      DEFAULT_OVERLAY_STATE.countdownMinutes,
  );
  nextState.reducedMotion = Boolean(nextState.reducedMotion);

  return nextState;
}
