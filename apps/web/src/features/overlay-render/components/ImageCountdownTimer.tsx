import type { CSSProperties } from 'react';
import { useState } from 'react';
import { useCountdown } from '../../../hooks/useCountdown';
import type { TimerDynamicField } from '../../../types/overlay.types';
import { getTimeParts } from '../../../utils/formatTime';
import { ImageDigit } from './ImageDigit';

type ImageCountdownTimerProps = {
  className?: string;
  storageKey: string;
  timer: TimerDynamicField;
  previewSeconds?: number;
};

const digitAssetBasePath = '/assets/starting/timer_assets/gold';

export function ImageCountdownTimer({
  className,
  previewSeconds,
  storageKey,
  timer,
}: ImageCountdownTimerProps) {
  const countdown = useCountdown(timer.durationSeconds, storageKey);
  const [useImageDigits, setUseImageDigits] = useState(true);
  const timeParts = previewSeconds === undefined
    ? countdown.parts
    : getTimeParts(previewSeconds);
  const groups = [
    { id: 'hours', value: timeParts.hours },
    { id: 'minutes', value: timeParts.minutes },
    { id: 'seconds', value: timeParts.seconds },
  ];
  const style = {
    '--timer-left': timer.left,
    '--timer-top': timer.top,
    '--timer-width': timer.width,
    '--timer-height': timer.height,
    '--timer-digit-width': timer.digitWidth,
    '--timer-digit-height': timer.digitHeight,
    '--timer-colon-width': timer.colonWidth,
    '--timer-colon-height': timer.colonHeight,
    '--timer-group-gap': timer.groupGap,
    '--timer-digit-gap': timer.digitGap,
    '--timer-label-size': timer.labelSize,
    '--timer-label-gap': timer.labelGap,
  } as CSSProperties;

  if (!useImageDigits) {
    return (
      <div className={`image-countdown ${className ?? ''}`} style={style}>
        <div className="image-countdown__fallback">
          {timeParts.hours}:{timeParts.minutes}:{timeParts.seconds}
        </div>
      </div>
    );
  }

  return (
    <div className={`image-countdown ${className ?? ''}`} style={style}>
      {groups.map((group, index) => (
        <div className="image-countdown__cluster" key={group.id}>
          <div className="image-countdown__group">
            <div className="image-countdown__digits">
              {group.value.split('').map((digit, digitIndex) => (
                <ImageDigit
                  alt={digit}
                  className="image-countdown__digit"
                  key={`${group.id}-${digitIndex}`}
                  src={`${digitAssetBasePath}/${digit}.png`}
                  value={digit}
                  onImageError={() => setUseImageDigits(false)}
                />
              ))}
            </div>
          </div>
          {index < groups.length - 1 ? (
            <ImageDigit
              alt=":"
              className="image-countdown__colon"
              src={`${digitAssetBasePath}/colon.png`}
              value=":"
              onImageError={() => setUseImageDigits(false)}
            />
          ) : null}
        </div>
      ))}
    </div>
  );
}
