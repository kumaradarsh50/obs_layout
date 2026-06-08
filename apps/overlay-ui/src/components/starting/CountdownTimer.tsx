import { type CSSProperties } from 'react';
import type { StartingTimerConfig } from '../../config/startingScreenConfig';

type CountdownTimerProps = {
  config: StartingTimerConfig;
  canvasWidth: number;
  canvasHeight: number;
  hours: string;
  minutes: string;
  seconds: string;
};

type DigitPairProps = {
  value: string;
  label: string;
  config: StartingTimerConfig;
};

function toPercent(value: number, base: number) {
  return `${(value / base) * 100}%`;
}

function imageSource(config: StartingTimerConfig, value: string) {
  return `${config.assetPath}/${value === ':' ? 'colon' : value}.png`;
}

function TimerImage({
  value,
  className,
  config,
}: {
  value: string;
  className: string;
  config: StartingTimerConfig;
}) {
  return (
    <img
      className={className}
      src={imageSource(config, value)}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
    />
  );
}

function DigitPair({ value, label, config }: DigitPairProps) {
  const [first = '0', second = '0'] = value.padStart(2, '0').split('');

  return (
    <div className="starting-countdown__group">
      <div className="starting-countdown__digits">
        <TimerImage
          value={first}
          className="starting-countdown__digit"
          config={config}
        />
        <TimerImage
          value={second}
          className="starting-countdown__digit"
          config={config}
        />
      </div>

      {config.showLabels && (
        <span className="starting-countdown__label">{label}</span>
      )}
    </div>
  );
}

export function CountdownTimer({
  config,
  canvasWidth,
  canvasHeight,
  hours,
  minutes,
  seconds,
}: CountdownTimerProps) {
  const timerStyle = {
    '--timer-left': toPercent(config.left, canvasWidth),
    '--timer-top': toPercent(config.top, canvasHeight),
    '--timer-width': toPercent(config.width, canvasWidth),
    '--timer-height': toPercent(config.height, canvasHeight),
    '--timer-group-gap': `${config.groupGap}px`,
    '--timer-digit-gap': `${config.digitGap}px`,
    '--timer-label-gap': `${config.labelGap}px`,
    '--timer-label-size': `${config.labelFontSize}px`,
    '--timer-label-color': config.labelColor,
    '--timer-digit-width': `${config.digitWidth}px`,
    '--timer-digit-height': `${config.digitHeight}px`,
    '--timer-colon-width': `${config.colonWidth}px`,
    '--timer-colon-height': `${config.colonHeight}px`,
  } as CSSProperties;

  return (
    <section
      className={`starting-countdown${
        config.showLabels ? ' starting-countdown--with-labels' : ''
      }`}
      style={timerStyle}
      aria-label={`Countdown timer ${hours}:${minutes}:${seconds}`}
    >
      <DigitPair value={hours} label="HOURS" config={config} />

      {config.showColons && (
        <TimerImage
          value=":"
          className="starting-countdown__colon"
          config={config}
        />
      )}

      <DigitPair value={minutes} label="MINUTES" config={config} />

      {config.showColons && (
        <TimerImage
          value=":"
          className="starting-countdown__colon"
          config={config}
        />
      )}

      <DigitPair value={seconds} label="SECONDS" config={config} />
    </section>
  );
}
