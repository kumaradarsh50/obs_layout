import { useMemo, useState, type CSSProperties } from 'react';
import type { StartingTimerConfig } from '../../config/startingScreenConfig';

type CountdownTimerProps = {
  config: StartingTimerConfig;
  canvasWidth: number;
  canvasHeight: number;
  hours: string;
  minutes: string;
  seconds: string;
};

type TimerGroupProps = {
  value: string;
  label: string;
  config: StartingTimerConfig;
  useImageAssets: boolean;
  onImageError: () => void;
};

function toPercent(value: number, base: number) {
  return `${(value / base) * 100}%`;
}

function getTimerImageSource(config: StartingTimerConfig, value: string) {
  return `${config.timerAssetPath}/${value === ':' ? 'colon' : value}.png`;
}

function TimerImage({
  value,
  className,
  config,
  onImageError,
}: {
  value: string;
  className: string;
  config: StartingTimerConfig;
  onImageError: () => void;
}) {
  return (
    <img
      className={className}
      src={getTimerImageSource(config, value)}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      onError={onImageError}
    />
  );
}

function TimerGroup({
  value,
  label,
  config,
  useImageAssets,
  onImageError,
}: TimerGroupProps) {
  const [first = '0', second = '0'] = value.padStart(2, '0').split('');

  return (
    <div className="starting-countdown__group">
      {useImageAssets ? (
        <div className="starting-countdown__digits">
          <TimerImage
            value={first}
            className="starting-countdown__digit"
            config={config}
            onImageError={onImageError}
          />
          <TimerImage
            value={second}
            className="starting-countdown__digit"
            config={config}
            onImageError={onImageError}
          />
        </div>
      ) : (
        <span className="starting-countdown__value" data-value={value}>
          {value}
        </span>
      )}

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
  const [imageAssetsFailed, setImageAssetsFailed] = useState(false);
  const useImageAssets = config.renderer === 'image' && !imageAssetsFailed;

  const timerStyle = useMemo(
    () =>
      ({
        '--timer-left': toPercent(config.left, canvasWidth),
        '--timer-top': toPercent(config.top, canvasHeight),
        '--timer-width': toPercent(config.width, canvasWidth),
        '--timer-height': toPercent(config.height, canvasHeight),
        '--timer-group-gap': `${config.groupGap}px`,
        '--timer-digit-gap': `${config.digitGap}px`,
        '--timer-label-gap': `${config.labelGap}px`,
        '--timer-digit-width': `${config.digitWidth}px`,
        '--timer-digit-height': `${config.digitHeight}px`,
        '--timer-colon-width': `${config.colonWidth}px`,
        '--timer-colon-height': `${config.colonHeight}px`,
        '--timer-value-size': `${config.valueFontSize}px`,
        '--timer-label-size': `${config.labelFontSize}px`,
        '--timer-colon-size': `${config.colonFontSize}px`,
        '--timer-value-color': config.valueColor,
        '--timer-label-color': config.labelColor,
        '--timer-colon-color': config.colonColor,
        '--timer-glow-color': config.glowColor,
        '--timer-text-shadow': config.textShadow,
      }) as CSSProperties,
    [canvasHeight, canvasWidth, config],
  );

  const ariaLabel = `${hours}:${minutes}:${seconds}`;
  const handleImageError = () => setImageAssetsFailed(true);

  return (
    <section
      className={`starting-countdown starting-countdown--${useImageAssets ? 'image' : 'text'}`}
      style={timerStyle}
      aria-label={`Countdown timer ${ariaLabel}`}
    >
      <TimerGroup
        value={hours}
        label="HOURS"
        config={config}
        useImageAssets={useImageAssets}
        onImageError={handleImageError}
      />

      {config.showColons && (
        useImageAssets ? (
          <TimerImage
            value=":"
            className="starting-countdown__colon-image"
            config={config}
            onImageError={handleImageError}
          />
        ) : (
          <span className="starting-countdown__colon" aria-hidden="true">
            :
          </span>
        )
      )}

      <TimerGroup
        value={minutes}
        label="MINUTES"
        config={config}
        useImageAssets={useImageAssets}
        onImageError={handleImageError}
      />

      {config.showColons && (
        useImageAssets ? (
          <TimerImage
            value=":"
            className="starting-countdown__colon-image"
            config={config}
            onImageError={handleImageError}
          />
        ) : (
          <span className="starting-countdown__colon" aria-hidden="true">
            :
          </span>
        )
      )}

      <TimerGroup
        value={seconds}
        label="SECONDS"
        config={config}
        useImageAssets={useImageAssets}
        onImageError={handleImageError}
      />
    </section>
  );
}
