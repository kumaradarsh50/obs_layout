import type { CSSProperties } from 'react';
import { CountdownTimer } from '../../components/starting/CountdownTimer';
import { StartingBackground } from '../../components/starting/StartingBackground';
import { startingScreenConfig } from '../../config/startingScreenConfig';
import { useCountdown } from '../../hooks/useCountdown';
import { useOverlayControlState } from '../../hooks/useOverlayControlState';
import './StartingScreen.css';

type StartingTimerLayerProps = {
  timer: typeof startingScreenConfig.timer & { resetKey: number };
};

function StartingTimerLayer({ timer }: StartingTimerLayerProps) {
  const countdown = useCountdown(timer.durationSeconds, String(timer.resetKey));

  return (
    <CountdownTimer
      config={timer}
      canvasWidth={startingScreenConfig.canvasWidth}
      canvasHeight={startingScreenConfig.canvasHeight}
      hours={countdown.hours}
      minutes={countdown.minutes}
      seconds={countdown.seconds}
    />
  );
}

export function StartingScreen() {
  const { state } = useOverlayControlState();
  const startingState = state.starting;

  return (
    <main className="starting-screen" aria-label="Stream starting soon">
      <div
        className="starting-screen__stage"
        style={
          {
            '--starting-canvas-width': `${startingScreenConfig.canvasWidth}`,
            '--starting-canvas-height': `${startingScreenConfig.canvasHeight}`,
          } as CSSProperties
        }
      >
        <StartingBackground src={startingState.backgroundImage} />
        <StartingTimerLayer
          key={`${startingState.timer.durationSeconds}-${startingState.timer.resetKey}`}
          timer={startingState.timer}
        />
      </div>
    </main>
  );
}
