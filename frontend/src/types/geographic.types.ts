
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface GeographicData {
  total_sekolah: number;
  total_provinsi: number;
  total_kabupaten_kota: number;
  total_kecamatan: number;
}

export type GeographicResponse = ApiResponse<GeographicData>;

// Distribusi peserta didik per provinsi
export interface ProvinceData {
  kode_wilayah: string;
  nama_wilayah: string;
  tk_sederajat: number;
  kb_sederajat: number;
  tpa: number;
  sps: number;
  sd_sederajat: number;
  smp_sederajat: number;
  sma_sederajat: number;
  smk_sederajat: number;
  slb: number;
  total_peserta_didik: number;
}

// Distribusi sekolah per kabupaten/kota
export interface KabupatenDistribution {
  kabupaten: string;
  total_sekolah: number;
}

// Detail kabupaten/kota
export interface KabupatenDetail {
  kabupaten: string;
  total_sekolah: number;
  total_kecamatan: number;
}

// Distribusi sekolah per kecamatan
export interface KecamatanDistribution {
  kecamatan: string;
  total_sekolah: number;
}

// Distribusi sekolah berdasarkan kelompok jenjang
export interface EducationLevelDistribution {
  jenjang: string;
  jumlah: number;
}
