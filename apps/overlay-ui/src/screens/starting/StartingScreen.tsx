import type { CSSProperties } from 'react';
import { CountdownTimer } from '../../components/starting/CountdownTimer';
import { StartingBackground } from '../../components/starting/StartingBackground';
import { startingScreenConfig } from '../../config/startingScreenConfig';
import { useCountdown } from '../../hooks/useCountdown';
import './StartingScreen.css';

export function StartingScreen() {
  const countdown = useCountdown(startingScreenConfig.timer.durationSeconds);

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
        <StartingBackground src={startingScreenConfig.backgroundImage} />
        <CountdownTimer
          config={startingScreenConfig.timer}
          canvasWidth={startingScreenConfig.canvasWidth}
          canvasHeight={startingScreenConfig.canvasHeight}
          hours={countdown.hours}
          minutes={countdown.minutes}
          seconds={countdown.seconds}
        />
      </div>
    </main>
  );
}
