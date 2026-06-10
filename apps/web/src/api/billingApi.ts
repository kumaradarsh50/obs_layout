import { httpClient } from './httpClient';
import type { BillingPlansResponse } from '../types/api.types';

export async function getBillingPlans() {
  const response = await httpClient.get<BillingPlansResponse>('/billing/plans');
  return response.data;
}
