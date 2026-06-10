function getDefaultApiBaseUrl() {
  if (typeof window === 'undefined') {
    return 'http://127.0.0.1:3001/api';
  }

  const { hostname, protocol } = window.location;
  const nextProtocol = protocol === 'https:' ? 'https:' : 'http:';
  const apiHost = hostname || '127.0.0.1';

  return `${nextProtocol}//${apiHost}:3001/api`;
}

export const APP_CONFIG = {
  appName: 'MissEVIL Live Overlay',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL?.trim() || getDefaultApiBaseUrl(),
  canvasWidth: 1920,
  canvasHeight: 1080,
} as const;
