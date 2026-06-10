import { httpClient } from './httpClient';
import type { SessionResponse } from '../types/api.types';

export async function getSession() {
  const response = await httpClient.get<SessionResponse>('/session');
  return response.data;
}
