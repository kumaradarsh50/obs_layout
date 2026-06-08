import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY_PREFIX = 'miss-evil-starting-countdown-v2';

function normalizeDuration(durationSeconds: number) {
  return Math.max(1, Number.parseInt(String(durationSeconds), 10) || 600);
}

function readRemainingSeconds(durationSeconds: number, storageKey: string) {
  const normalizedDuration = normalizeDuration(durationSeconds);

  try {
    const rawValue = window.localStorage.getItem(storageKey);

    if (!rawValue) {
      return normalizedDuration;
    }

    const parsedValue = JSON.parse(rawValue) as {
      durationSeconds?: number;
      remainingSeconds?: number;
    };
    const storedSeconds = Number(parsedValue.remainingSeconds);

    if (
      parsedValue.durationSeconds === normalizedDuration &&
      Number.isFinite(storedSeconds)
    ) {
      if (storedSeconds <= 0) {
        return normalizedDuration;
      }

      return Math.max(0, Math.min(normalizedDuration, storedSeconds));
    }
  } catch {
    // Ignore invalid localStorage data and start from the configured duration.
  }

  return normalizedDuration;
}

function writeRemainingSeconds(
  durationSeconds: number,
  remainingSeconds: number,
  storageKey: string,
) {
  try {
    window.localStorage.setItem(
      storageKey,
      JSON.stringify({
        durationSeconds: normalizeDuration(durationSeconds),
        remainingSeconds,
      }),
    );
  } catch {
    // OBS Browser Source can be configured with restricted storage.
  }
}

export function useCountdown(durationSeconds = 600, storageScope = 'default') {
  const normalizedDuration = normalizeDuration(durationSeconds);
  const storageKey = `${STORAGE_KEY_PREFIX}-${storageScope}`;
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    readRemainingSeconds(normalizedDuration, storageKey),
  );

  useEffect(() => {
    writeRemainingSeconds(normalizedDuration, remainingSeconds, storageKey);
  }, [normalizedDuration, remainingSeconds, storageKey]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemainingSeconds((currentSeconds) =>
        currentSeconds > 0 ? currentSeconds - 1 : 0,
      );
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return useMemo(() => {
    const secondsLeft = Math.max(0, remainingSeconds);
    const hours = Math.floor(secondsLeft / 3600);
    const minutes = Math.floor((secondsLeft % 3600) / 60);
    const seconds = secondsLeft % 60;

    return {
      remainingSeconds: secondsLeft,
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
      isComplete: secondsLeft === 0,
    };
  }, [remainingSeconds]);
}
