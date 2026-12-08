
export interface School {
  npsn: string;
  nama: string;
  bentuk: string;
  jenis: string;
  status: string;
  jenjang: string;
  kabupaten: string;
  kecamatan: string;
  kelurahan: string;
  alamat: string;
  jalur: string;
  pembina: string;
}

export interface SchoolMeta {
  page: number;
  page_size: number;
  total_data: number;
  total_pages: number;
}

export interface SchoolsResponse {
  success: boolean;
  message: string;
  data: School[];
  meta: SchoolMeta;
}

// Parameter pencarian dan filter sekolah
export interface SchoolFilters {
  jenjang?: string;
  status?: string;
  bentuk?: string;
  jenis?: string;
  jalur?: string;
  kabupaten?: string;
  kecamatan?: string;
  search?: string;
  page?: number;
  page_size?: number;
}

// Pilihan filter dari backend
export interface SchoolOptions {
  jenjang: string[];
  status: string[];
  bentuk: string[];
  jenis: string[];
  jalur: string[];
  kabupaten: string[];
  kecamatan: string[];
}

// Respons detail satu sekolah
export interface SchoolDetailResponse {
  success: boolean;
  message: string;
  data: School;
}
