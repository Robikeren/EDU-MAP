
import api from './api';
import type {
  ApiResponse,
  SchoolListResponse,
  SchoolOptions,
  SchoolRecord,
  SchoolFilters,
} from '../types/data-explorer.types';

export const getSchools = async (filters: SchoolFilters) => {
  const params = Object.fromEntries(
    Object.entries(filters).filter(
      ([, value]) => value !== '' && value !== null && value !== undefined
    )
  );

  const response = await api.get<SchoolListResponse>('/schools/', {
    params,
  });

  return response.data;
};

export const getSchoolOptions = async () => {
  const response = await api.get<ApiResponse<SchoolOptions>>(
    '/schools/options'
  );

  return response.data.data;
};

export const getSchoolDetail = async (npsn: string) => {
  const response = await api.get<ApiResponse<SchoolRecord>>(
    `/schools/${encodeURIComponent(npsn)}`
  );

  return response.data.data;
};
