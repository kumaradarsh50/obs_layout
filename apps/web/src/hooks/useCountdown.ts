import { useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { getTimeParts } from '../utils/formatTime';

type StoredCountdown = {
  durationSeconds: number;
  endTime: number;
};

export const COUNTDOWN_CHANGE_EVENT = 'miss-evil-countdown-change';

function getStorageKey(storageKey: string) {
  return `${STORAGE_KEYS.countdownPrefix}:${storageKey}`;
}

function readEndTime(storageKey: string, durationSeconds: number): number {
  try {
    const key = getStorageKey(storageKey);
    const rawCountdown = window.localStorage.getItem(key);
    const savedCountdown = rawCountdown
      ? (JSON.parse(rawCountdown) as Partial<StoredCountdown>)
      : null;

    const savedEndTime = savedCountdown?.endTime;

    if (
      savedCountdown?.durationSeconds === durationSeconds &&
      typeof savedEndTime === 'number' &&
      Number.isFinite(savedEndTime) &&
      savedEndTime > Date.now()
    ) {
      return savedEndTime;
    }

    const nextEndTime = Date.now() + durationSeconds * 1000;
    window.localStorage.setItem(
      key,
      JSON.stringify({ durationSeconds, endTime: nextEndTime }),
    );
    return nextEndTime;
  } catch {
    return Date.now() + durationSeconds * 1000;
  }
}

export function resetCountdown(storageKey: string, durationSeconds: number) {
  try {
    const key = getStorageKey(storageKey);

    window.localStorage.setItem(
      key,
      JSON.stringify({
        durationSeconds,
        endTime: Date.now() + durationSeconds * 1000,
      }),
    );
    window.dispatchEvent(
      new CustomEvent(COUNTDOWN_CHANGE_EVENT, {
        detail: { storageKey: key },
      }),
    );
  } catch {
    // Ignore storage failures inside OBS Browser Source.
  }
}

export function useCountdown(durationSeconds: number, storageKey = 'default') {
  const [endTime, setEndTime] = useState(() =>
    readEndTime(storageKey, durationSeconds),
  );
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    Math.max(0, Math.ceil((endTime - Date.now()) / 1000)),
  );

  useEffect(() => {
    const nextEndTime = readEndTime(storageKey, durationSeconds);
    setEndTime(nextEndTime);
    setRemainingSeconds(Math.max(0, Math.ceil((nextEndTime - Date.now()) / 1000)));
  }, [durationSeconds, storageKey]);

  useEffect(() => {
    const key = getStorageKey(storageKey);

    function syncCountdown(changedKey?: string | null) {
      if (changedKey && changedKey !== key) {
        return;
      }

      const nextEndTime = readEndTime(storageKey, durationSeconds);
      setEndTime(nextEndTime);
      setRemainingSeconds(Math.max(0, Math.ceil((nextEndTime - Date.now()) / 1000)));
    }

    function handleStorage(event: StorageEvent) {
      syncCountdown(event.key);
    }

    function handleCountdownChange(event: Event) {
      const detail = (event as CustomEvent<{ storageKey?: string }>).detail;
      syncCountdown(detail?.storageKey);
    }

    window.addEventListener('storage', handleStorage);
    window.addEventListener(COUNTDOWN_CHANGE_EVENT, handleCountdownChange);

    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(COUNTDOWN_CHANGE_EVENT, handleCountdownChange);
    };
  }, [durationSeconds, storageKey]);

  useEffect(() => {
    const initialRemaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

    if (initialRemaining <= 0) {
      setRemainingSeconds(0);
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      const nextRemaining = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000),
      );

      setRemainingSeconds(nextRemaining);

      if (nextRemaining <= 0) {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [endTime]);

  return useMemo(
    () => ({
      remainingSeconds,
      parts: getTimeParts(remainingSeconds),
      reset: () => {
        resetCountdown(storageKey, durationSeconds);
        const nextEndTime = readEndTime(storageKey, durationSeconds);
        setEndTime(nextEndTime);
      },
    }),
    [durationSeconds, remainingSeconds, storageKey],
  );
}
