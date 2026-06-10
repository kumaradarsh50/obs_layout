import type {
  OverlayScreenConfig,
  ScreenId,
  TextDynamicField,
  TimerDynamicField,
} from '../../../types/overlay.types';

export type EditableTextField = TextDynamicField & {
  label?: string;
};

export type EditableTextFieldEntry = readonly [string, EditableTextField];

export type AnchorId =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'middle-left'
  | 'middle-center'
  | 'middle-right'
  | 'bottom-left'
  | 'bottom-center'
  | 'bottom-right';

export type AnchorDefinition = {
  col: 0 | 1 | 2;
  id: AnchorId;
  row: 0 | 1 | 2;
};

export type DurationParts = {
  hours: number;
  minutes: number;
};

export type TimerScreenId = 'starting' | 'brb';

export type ScreenUpdater = (
  screenId: ScreenId,
  updater: (screen: OverlayScreenConfig) => OverlayScreenConfig,
) => void;

export type TimerPath = 'dynamicFields.timer' | 'dynamicFields.resumeTimer';

export type TimerSectionModel = {
  activeAnchor: AnchorId;
  duration: DurationParts;
  timer: TimerDynamicField;
  timerPath: TimerPath;
};
