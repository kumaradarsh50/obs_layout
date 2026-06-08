import axios from 'axios';
import type { OverlayState } from '../types/overlay';

export const OVERLAY_API_URL =
  import.meta.env.VITE_OVERLAY_API_URL ??
  import.meta.env.VITE_OVERLAY_SOCKET_URL ??
  'http://localhost:5174';

const overlayApi = axios.create({
  baseURL: OVERLAY_API_URL,
  timeout: 1800,
  headers: {
    'content-type': 'application/json',
  },
});

type OverlayStateResponse = {
  ok: boolean;
  state: OverlayState;
};

export async function fetchOverlayState() {
  const response = await overlayApi.get<OverlayStateResponse>('/state');
  return response.data.state;
}

export async function postOverlayState(state: OverlayState) {
  const response = await overlayApi.post<OverlayStateResponse>('/update', state);
  return response.data.state;
}
