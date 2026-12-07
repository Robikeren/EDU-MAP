
import api from './api';

import type {
  GeographicResponse,
  ApiResponse,
  ProvinceData,
  KabupatenDistribution,
  KabupatenDetail,
  KecamatanDistribution,
  EducationLevelDistribution,
} from '../types/geographic.types';

// Ringkasan geografis
export const getGeographic = async (): Promise<GeographicResponse> => {
  const response = await api.get<GeographicResponse>('/geographic/');
  return response.data;
};

// Distribusi peserta didik per provinsi
export const getGeographicProvinces = async (): Promise<
  ApiResponse<ProvinceData[]>
> => {
  const response = await api.get<ApiResponse<ProvinceData[]>>(
    '/geographic/provinces'
  );
  return response.data;
};

// Distribusi sekolah per kabupaten/kota
export const getGeographicKabupaten = async (): Promise<
  ApiResponse<KabupatenDistribution[]>
> => {
  const response = await api.get<ApiResponse<KabupatenDistribution[]>>(
    '/geographic/kabupaten'
  );
  return response.data;
};

// Detail kabupaten/kota
export const getKabupatenDetail = async (
  kabupaten: string
): Promise<ApiResponse<KabupatenDetail>> => {
  const response = await api.get<ApiResponse<KabupatenDetail>>(
    `/geographic/kabupaten/${encodeURIComponent(kabupaten)}`
  );
  return response.data;
};

// Distribusi sekolah per kecamatan
export const getKabupatenKecamatan = async (
  kabupaten: string
): Promise<ApiResponse<KecamatanDistribution[]>> => {
  const response = await api.get<ApiResponse<KecamatanDistribution[]>>(
    `/geographic/kabupaten/${encodeURIComponent(kabupaten)}/kecamatan`
  );
  return response.data;
};

// Distribusi sekolah berdasarkan jenjang pendidikan
export const getKabupatenLevels = async (
  kabupaten: string
): Promise<ApiResponse<EducationLevelDistribution[]>> => {
  const response = await api.get<ApiResponse<EducationLevelDistribution[]>>(
    `/geographic/kabupaten/${encodeURIComponent(kabupaten)}/levels`
  );
  return response.data;
};
