import axios from 'axios';
import { APP_CONFIG } from '../config/appConfig';

function shouldSwapToCurrentHost(hostname: string, currentHostname: string) {
  if (!currentHostname || currentHostname === hostname) {
    return false;
  }

  return (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname === '0.0.0.0'
  );
}

function resolveApiBaseUrl() {
  const rawBaseUrl = APP_CONFIG.apiBaseUrl.replace(/\/+$/, '');

  if (typeof window === 'undefined') {
    return rawBaseUrl;
  }

  try {
    const parsedUrl = new URL(rawBaseUrl);
    const currentHostname = window.location.hostname;

    if (shouldSwapToCurrentHost(parsedUrl.hostname, currentHostname)) {
      parsedUrl.hostname = currentHostname;
    }

    return parsedUrl.toString().replace(/\/+$/, '');
  } catch {
    return rawBaseUrl;
  }
}

const normalizedApiBaseUrl = resolveApiBaseUrl();
const apiBaseUrl = normalizedApiBaseUrl.endsWith('/api')
  ? normalizedApiBaseUrl
  : `${normalizedApiBaseUrl}/api`;

export const httpClient = axios.create({
  baseURL: apiBaseUrl,
  timeout: 10000,
});

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as { error?: string; message?: string } | undefined;
    return data?.error ?? data?.message ?? error.message;
  }

  return error instanceof Error ? error.message : 'Request failed.';
}

export function isNetworkError(error: unknown) {
  return axios.isAxiosError(error) && !error.response;
}
