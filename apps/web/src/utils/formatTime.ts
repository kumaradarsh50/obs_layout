export type TimeParts = {
  hours: string;
  minutes: string;
  seconds: string;
};

export function getTimeParts(totalSeconds: number): TimeParts {
  const safeSeconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(safeSeconds / 3600);
  const minutes = Math.floor((safeSeconds % 3600) / 60);
  const seconds = safeSeconds % 60;

  return {
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export function formatTime(totalSeconds: number) {
  const parts = getTimeParts(totalSeconds);
  return `${parts.hours}:${parts.minutes}:${parts.seconds}`;
}
