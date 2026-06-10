import type {
  BrbScreenConfig,
  OverlayConfigFieldValue,
  OverlayScreenConfig,
  StartingScreenConfig,
  TextDynamicField,
  TimerDynamicField,
} from '../../../types/overlay.types';
import {
  BUILT_IN_FIELD_LABELS,
  DESIGN_HEIGHT,
  DESIGN_WIDTH,
  TIMER_ANCHORS,
} from '../constants/overlayControl.constants';
import type {
  AnchorDefinition,
  AnchorId,
  DurationParts,
  EditableTextField,
  EditableTextFieldEntry,
  TimerPath,
  TimerSectionModel,
} from '../types/overlayControl.types';

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

export function isEditableTextField(value: unknown): value is EditableTextField {
  return (
    isRecord(value) &&
    typeof value.value === 'string' &&
    typeof value.left === 'number' &&
    typeof value.top === 'number' &&
    typeof value.width === 'number' &&
    typeof value.height === 'number' &&
    typeof value.fontSize === 'number'
  );
}

export function numberValue(value: string, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function splitDuration(seconds: number): DurationParts {
  const totalMinutes = Math.max(0, Math.round(seconds / 60));

  return {
    hours: Math.floor(totalMinutes / 60),
    minutes: totalMinutes % 60,
  };
}

export function durationPartsToSeconds(duration: DurationParts) {
  return duration.hours * 3600 + duration.minutes * 60;
}

export function getTimer(screen: StartingScreenConfig | BrbScreenConfig) {
  return screen.id === 'starting'
    ? screen.dynamicFields.timer
    : screen.dynamicFields.resumeTimer;
}

export function getTimerPath(screen: StartingScreenConfig | BrbScreenConfig): TimerPath {
  return screen.id === 'starting'
    ? 'dynamicFields.timer'
    : 'dynamicFields.resumeTimer';
}

export function getTextFieldEntries(
  screen: OverlayScreenConfig,
): EditableTextFieldEntry[] {
  return Object.entries(screen.dynamicFields as unknown as Record<string, unknown>)
    .filter(([, value]) => isEditableTextField(value))
    .map(([key, value]) => [key, value as EditableTextField] as const);
}

export function getFieldLabel(key: string, field: EditableTextField) {
  return field.label || BUILT_IN_FIELD_LABELS[key] || key;
}

export function createDefaultTextField(label = 'New Field'): EditableTextField {
  return {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: 800,
    height: 42,
    label,
    left: 760,
    textAlign: 'center',
    top: 520,
    value: 'Value',
    width: 400,
  };
}

export function anchorPosition(
  anchor: AnchorDefinition,
  timer: TimerDynamicField,
) {
  const left =
    anchor.col === 0
      ? 0
      : anchor.col === 1
        ? Math.round((DESIGN_WIDTH - timer.width) / 2)
        : DESIGN_WIDTH - timer.width;
  const top =
    anchor.row === 0
      ? 0
      : anchor.row === 1
        ? Math.round((DESIGN_HEIGHT - timer.height) / 2)
        : DESIGN_HEIGHT - timer.height;

  return {
    left: Math.max(0, left),
    top: Math.max(0, top),
  };
}

export function closestAnchor(timer: TimerDynamicField): AnchorId {
  let closest = TIMER_ANCHORS[0];
  let closestDistance = Number.POSITIVE_INFINITY;

  for (const anchor of TIMER_ANCHORS) {
    const position = anchorPosition(anchor, timer);
    const distance =
      Math.abs(position.left - timer.left) + Math.abs(position.top - timer.top);

    if (distance < closestDistance) {
      closest = anchor;
      closestDistance = distance;
    }
  }

  return closest.id;
}

export function getTimerSectionModel(
  screen: StartingScreenConfig | BrbScreenConfig,
): TimerSectionModel {
  const timer = getTimer(screen);

  return {
    activeAnchor: closestAnchor(timer),
    duration: splitDuration(timer.durationSeconds),
    timer,
    timerPath: getTimerPath(screen),
  };
}

export function isTextDynamicField(value: unknown): value is TextDynamicField {
  return isEditableTextField(value);
}

export function updateDurationValue(
  currentSeconds: number,
  field: 'hours' | 'minutes',
  rawValue: string,
): OverlayConfigFieldValue {
  const current = splitDuration(currentSeconds);
  const next = {
    ...current,
    [field]:
      field === 'minutes'
        ? Math.max(0, Math.min(59, numberValue(rawValue, current.minutes)))
        : Math.max(0, numberValue(rawValue, current.hours)),
  };

  return durationPartsToSeconds(next);
}
