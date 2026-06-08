export function formatDuration(totalSeconds: number) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  const parts = hours > 0 ? [hours, minutes, remainingSeconds] : [minutes, remainingSeconds];

  return parts.map((part) => String(part).padStart(2, '0')).join(':');
}
