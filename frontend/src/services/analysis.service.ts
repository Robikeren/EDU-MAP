
import api from './api';
import type { AnalysisResponse } from '../types/analysis.types';

export const getAnalysis = async (): Promise<AnalysisResponse> => {
  const response = await api.get<AnalysisResponse>('/analysis/');
  return response.data;
};
