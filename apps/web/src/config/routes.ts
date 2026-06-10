import type { ControlScreenId, ScreenId } from '../types/overlay.types';

export const OBS_ROUTES: Record<ScreenId, string> = {
  starting: '/starting',
  live: '/live',
  brb: '/brb',
  ending: '/ending',
};

export const CONTROL_ROUTE = '/control';

export const CONTROL_NAV_ITEMS: Array<{
  id: ControlScreenId;
  label: string;
  route?: string;
}> = [
  { id: 'starting', label: 'Starting', route: OBS_ROUTES.starting },
  { id: 'live', label: 'Live', route: OBS_ROUTES.live },
  { id: 'brb', label: 'BRB', route: OBS_ROUTES.brb },
  { id: 'ending', label: 'Ending', route: OBS_ROUTES.ending },
  { id: 'assets', label: 'Assets' },
  { id: 'billing', label: 'Billing' },
  { id: 'settings', label: 'Settings' },
];
