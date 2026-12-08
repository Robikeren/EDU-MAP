
import api from './api';
import type { RegionsResponse } from '../types/region.types';

export const getRegions = async (): Promise<RegionsResponse> => {
  const response = await api.get<RegionsResponse>('/regions/');
  return response.data;
};
