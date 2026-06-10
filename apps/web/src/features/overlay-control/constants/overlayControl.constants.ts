import type { AnchorDefinition } from '../types/overlayControl.types';
import type { ScreenId } from '../../../types/overlay.types';

export const DESIGN_WIDTH = 1920;
export const DESIGN_HEIGHT = 1080;

export const BUILT_IN_FIELD_LABELS: Record<string, string> = {
  latestSubscriber: 'Subscribers',
  message: 'Message',
  recentMember: 'Name',
  targetGoal: 'Live Target',
};

export const REQUIRED_FIELD_KEYS: Record<ScreenId, string[]> = {
  brb: ['message'],
  ending: ['message'],
  live: ['recentMember', 'latestSubscriber', 'targetGoal'],
  starting: [],
};

export const TIMER_ANCHORS: AnchorDefinition[] = [
  { id: 'top-left', col: 0, row: 0 },
  { id: 'top-center', col: 1, row: 0 },
  { id: 'top-right', col: 2, row: 0 },
  { id: 'middle-left', col: 0, row: 1 },
  { id: 'middle-center', col: 1, row: 1 },
  { id: 'middle-right', col: 2, row: 1 },
  { id: 'bottom-left', col: 0, row: 2 },
  { id: 'bottom-center', col: 1, row: 2 },
  { id: 'bottom-right', col: 2, row: 2 },
];
