import type { ChangeEvent } from 'react';
import {
  type OverlayControlState,
  useOverlayControlState,
} from '../../hooks/useOverlayControlState';
import './ControlScreen.css';

type LiveTextKey = 'recentMember' | 'latestSubscriber' | 'targetGoal';

const liveTextLabels: Record<LiveTextKey, string> = {
  recentMember: 'Recent member',
  latestSubscriber: 'Latest subscriber',
  targetGoal: 'Target goal',
};

function toNumber(value: string, fallback: number) {
  const nextValue = Number(value);
  return Number.isFinite(nextValue) ? nextValue : fallback;
}

function TextInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="control-field">
      <span>{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}

function NumberInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="control-field">
      <span>{label}</span>
      <input
        type="number"
        value={value}
        onChange={(event: ChangeEvent<HTMLInputElement>) =>
          onChange(toNumber(event.target.value, value))
        }
      />
    </label>
  );
}

function CheckboxInput({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <label className="control-check">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

export function ControlScreen() {
  const { state, updateState, resetStartingTimer, resetAll } =
    useOverlayControlState();

  const updateStarting = (
    updates: Partial<OverlayControlState['starting']>,
  ) => {
    updateState((currentState) => ({
      ...currentState,
      starting: {
        ...currentState.starting,
        ...updates,
      },
    }));
  };

  const updateStartingTimer = (
    updates: Partial<OverlayControlState['starting']['timer']>,
  ) => {
    updateState((currentState) => ({
      ...currentState,
      starting: {
        ...currentState.starting,
        timer: {
          ...currentState.starting.timer,
          ...updates,
        },
      },
    }));
  };

  const updateLive = (updates: Partial<OverlayControlState['live']>) => {
    updateState((currentState) => ({
      ...currentState,
      live: {
        ...currentState.live,
        ...updates,
      },
    }));
  };

  const updateLiveText = (
    key: LiveTextKey,
    updates: Partial<OverlayControlState['live'][LiveTextKey]>,
  ) => {
    updateState((currentState) => ({
      ...currentState,
      live: {
        ...currentState.live,
        [key]: {
          ...currentState.live[key],
          ...updates,
        },
      },
    }));
  };

  const updateLiveQr = (
    updates: Partial<OverlayControlState['live']['qr']>,
  ) => {
    updateState((currentState) => ({
      ...currentState,
      live: {
        ...currentState.live,
        qr: {
          ...currentState.live.qr,
          ...updates,
        },
      },
    }));
  };

  return (
    <main className="control-screen">
      <header className="control-header">
        <div>
          <h1>MissEVIL Overlay Control</h1>
          <p>Local controls for template images, timer, text, and positions.</p>
        </div>

        <div className="control-actions">
          <button type="button" onClick={resetStartingTimer}>
            Reset timer
          </button>
          <button type="button" onClick={resetAll}>
            Reset all
          </button>
        </div>
      </header>

      <section className="control-section">
        <h2>Starting screen</h2>
        <div className="control-grid">
          <TextInput
            label="Background image"
            value={state.starting.backgroundImage}
            onChange={(backgroundImage) => updateStarting({ backgroundImage })}
          />
          <TextInput
            label="Timer asset path"
            value={state.starting.timer.assetPath}
            onChange={(assetPath) => updateStartingTimer({ assetPath })}
          />
          <NumberInput
            label="Duration seconds"
            value={state.starting.timer.durationSeconds}
            onChange={(durationSeconds) =>
              updateStartingTimer({ durationSeconds })
            }
          />
        </div>

        <div className="control-grid control-grid--compact">
          <NumberInput
            label="Timer left"
            value={state.starting.timer.left}
            onChange={(left) => updateStartingTimer({ left })}
          />
          <NumberInput
            label="Timer top"
            value={state.starting.timer.top}
            onChange={(top) => updateStartingTimer({ top })}
          />
          <NumberInput
            label="Timer width"
            value={state.starting.timer.width}
            onChange={(width) => updateStartingTimer({ width })}
          />
          <NumberInput
            label="Timer height"
            value={state.starting.timer.height}
            onChange={(height) => updateStartingTimer({ height })}
          />
          <NumberInput
            label="Digit width"
            value={state.starting.timer.digitWidth}
            onChange={(digitWidth) => updateStartingTimer({ digitWidth })}
          />
          <NumberInput
            label="Digit height"
            value={state.starting.timer.digitHeight}
            onChange={(digitHeight) => updateStartingTimer({ digitHeight })}
          />
          <NumberInput
            label="Colon width"
            value={state.starting.timer.colonWidth}
            onChange={(colonWidth) => updateStartingTimer({ colonWidth })}
          />
          <NumberInput
            label="Colon height"
            value={state.starting.timer.colonHeight}
            onChange={(colonHeight) => updateStartingTimer({ colonHeight })}
          />
          <NumberInput
            label="Group gap"
            value={state.starting.timer.groupGap}
            onChange={(groupGap) => updateStartingTimer({ groupGap })}
          />
          <NumberInput
            label="Digit gap"
            value={state.starting.timer.digitGap}
            onChange={(digitGap) => updateStartingTimer({ digitGap })}
          />
        </div>

        <div className="control-row">
          <CheckboxInput
            label="Show colons"
            checked={state.starting.timer.showColons}
            onChange={(showColons) => updateStartingTimer({ showColons })}
          />
          <CheckboxInput
            label="Show labels"
            checked={state.starting.timer.showLabels}
            onChange={(showLabels) => updateStartingTimer({ showLabels })}
          />
        </div>
      </section>

      <section className="control-section">
        <h2>Live screen</h2>
        <div className="control-grid">
          <TextInput
            label="Background image"
            value={state.live.backgroundImage}
            onChange={(backgroundImage) => updateLive({ backgroundImage })}
          />
          <TextInput
            label="QR image"
            value={state.live.qr.image}
            onChange={(image) => updateLiveQr({ image })}
          />
        </div>

        {(Object.keys(liveTextLabels) as LiveTextKey[]).map((key) => {
          const field = state.live[key];

          return (
            <div className="control-subsection" key={key}>
              <h3>{liveTextLabels[key]}</h3>
              <div className="control-grid">
                <TextInput
                  label="Value"
                  value={field.value}
                  onChange={(value) => updateLiveText(key, { value })}
                />
              </div>
              <div className="control-grid control-grid--compact">
                <NumberInput
                  label="Left"
                  value={field.left}
                  onChange={(left) => updateLiveText(key, { left })}
                />
                <NumberInput
                  label="Top"
                  value={field.top}
                  onChange={(top) => updateLiveText(key, { top })}
                />
                <NumberInput
                  label="Width"
                  value={field.width}
                  onChange={(width) => updateLiveText(key, { width })}
                />
                <NumberInput
                  label="Height"
                  value={field.height}
                  onChange={(height) => updateLiveText(key, { height })}
                />
                <NumberInput
                  label="Font size"
                  value={field.fontSize}
                  onChange={(fontSize) => updateLiveText(key, { fontSize })}
                />
              </div>
            </div>
          );
        })}

        <div className="control-subsection">
          <h3>QR position</h3>
          <div className="control-grid control-grid--compact">
            <NumberInput
              label="Left"
              value={state.live.qr.left}
              onChange={(left) => updateLiveQr({ left })}
            />
            <NumberInput
              label="Top"
              value={state.live.qr.top}
              onChange={(top) => updateLiveQr({ top })}
            />
            <NumberInput
              label="Width"
              value={state.live.qr.width}
              onChange={(width) => updateLiveQr({ width })}
            />
            <NumberInput
              label="Height"
              value={state.live.qr.height}
              onChange={(height) => updateLiveQr({ height })}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
