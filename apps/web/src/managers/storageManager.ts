export const storageManager = {
  read<T>(key: string, fallback: T): T {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
      return fallback;
    }
  },

  write<T>(key: string, value: T) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // OBS Browser Source storage can be restricted; backend remains source of truth.
    }
  },

  remove(key: string) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage failures in browser source contexts.
    }
  },
};
