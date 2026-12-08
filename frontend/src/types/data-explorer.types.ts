
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface SchoolRecord {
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

export interface PaginationMeta {
  page: number;
  page_size: number;
  total_data: number;
  total_pages: number;
}

export interface SchoolListResponse extends ApiResponse<SchoolRecord[]> {
  meta: PaginationMeta;
}

export interface SchoolOptions {
  jenjang: string[];
  status: string[];
  bentuk: string[];
  jenis: string[];
  jalur: string[];
  kabupaten: string[];
  kecamatan: string[];
}

export interface SchoolFilters {
  jenjang: string;
  status: string;
  bentuk: string;
  jenis: string;
  jalur: string;
  kabupaten: string;
  kecamatan: string;
  search: string;
  page: number;
  page_size: number;
}
