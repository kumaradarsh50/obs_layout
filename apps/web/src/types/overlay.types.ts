import type { ScreenId } from '@miss-evil/shared';

export type {
  AssetType,
  BrbScreenConfig,
  DummyOverlayData,
  EndingScreenConfig,
  ImageSlot,
  LiveScreenConfig,
  OverlayConfig,
  OverlayRoute,
  OverlayScreenConfig,
  OverlayScreenConfigMap,
  ScreenId,
  StartingScreenConfig,
  TextAlign,
  TextDynamicField,
  TimerDynamicField,
} from '@miss-evil/shared';

export type UtilityScreenId = 'assets' | 'billing' | 'settings';

export type ControlScreenId = ScreenId | UtilityScreenId;

export type OverlayConfigFieldValue = string | number | boolean;
