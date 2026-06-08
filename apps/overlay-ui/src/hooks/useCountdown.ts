import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'miss-evil-starting-countdown-v2';

type CountdownSnapshot = {
  durationSeconds: number;
  targetTime: number;
  remainingSeconds: number;
  updatedAt: number;
};

function normalizeDuration(durationSeconds: number) {
  return Math.max(1, Number.parseInt(String(durationSeconds), 10) || 600);
}

function getRemainingSeconds(targetTime: number) {
  return Math.max(0, Math.ceil((targetTime - Date.now()) / 1000));
}

function createSnapshot(durationSeconds: number): CountdownSnapshot {
  const normalizedDuration = normalizeDuration(durationSeconds);
  const targetTime = Date.now() + normalizedDuration * 1000;

  return {
    durationSeconds: normalizedDuration,
    targetTime,
    remainingSeconds: getRemainingSeconds(targetTime),
    updatedAt: Date.now(),
  };
}

function readStoredSnapshot(durationSeconds: number): CountdownSnapshot {
  const normalizedDuration = normalizeDuration(durationSeconds);

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY);

    if (!rawValue) {
      return createSnapshot(normalizedDuration);
    }

    const parsedValue = JSON.parse(rawValue) as Partial<CountdownSnapshot>;
    const targetTime = Number(parsedValue.targetTime);

    if (
      parsedValue.durationSeconds === normalizedDuration &&
      Number.isFinite(targetTime)
    ) {
      return {
        durationSeconds: normalizedDuration,
        targetTime,
        remainingSeconds: getRemainingSeconds(targetTime),
        updatedAt: Date.now(),
      };
    }
  } catch {
    // Use a fresh timer if OBS/localStorage returns invalid data.
  }

  return createSnapshot(normalizedDuration);
}

function writeSnapshot(snapshot: CountdownSnapshot) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
  } catch {
    // OBS Browser Source can be configured with restricted storage.
  }
}

export function useCountdown(durationSeconds = 600) {
  const [snapshot, setSnapshot] = useState<CountdownSnapshot>(() =>
    readStoredSnapshot(durationSeconds),
  );

  useEffect(() => {
    writeSnapshot(snapshot);
  }, [snapshot]);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setSnapshot((currentSnapshot) => {
        if (currentSnapshot.remainingSeconds === 0) {
          return currentSnapshot;
        }

        const nextSnapshot = {
          ...currentSnapshot,
          remainingSeconds: getRemainingSeconds(currentSnapshot.targetTime),
          updatedAt: Date.now(),
        };

        return nextSnapshot;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  return useMemo(() => {
    const remainingSeconds = snapshot.remainingSeconds;
    const hours = Math.floor(remainingSeconds / 3600);
    const minutes = Math.floor((remainingSeconds % 3600) / 60);
    const seconds = remainingSeconds % 60;

    return {
      remainingSeconds,
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
      isComplete: remainingSeconds === 0,
    };
  }, [snapshot.remainingSeconds]);
}
