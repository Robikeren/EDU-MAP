
import api from './api';
import type { OverviewResponse } from '../types/overview.types';

export const getOverview = async (): Promise<OverviewResponse> => {
  const response = await api.get<OverviewResponse>('/overview/');
  return response.data;
};
