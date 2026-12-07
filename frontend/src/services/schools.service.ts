
import api from './api';

import type {
  SchoolsResponse,
  SchoolFilters,
  SchoolOptions,
  SchoolDetailResponse,
} from '../types/school.types';

// Mengambil daftar sekolah dengan filter, pencarian, dan pagination
export const getSchools = async (
  filters: SchoolFilters = {}
): Promise<SchoolsResponse> => {
  const response = await api.get<SchoolsResponse>('/schools/', {
    params: filters,
  });

  return response.data;
};

// Mengambil pilihan filter dari backend
export const getSchoolOptions = async (): Promise<SchoolOptions> => {
  const response = await api.get('/schools/options');

  return response.data.data;
};

// Mengambil detail sekolah berdasarkan NPSN
export const getSchoolDetail = async (
  npsn: string
): Promise<SchoolDetailResponse> => {
  const response = await api.get<SchoolDetailResponse>(
    `/schools/${npsn}`
  );

  return response.data;
};
