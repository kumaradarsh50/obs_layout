import { httpClient } from './httpClient';
import type { DummyOverlayData } from '../types/overlay.types';

export async function getDummyOverlayData() {
  const response = await httpClient.get<DummyOverlayData>('/overlay-data/dummy');
  return response.data;
}
