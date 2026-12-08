export interface OverviewDistributionItem {
  kategori: string;
  jumlah: number;
}

export interface OverviewSummary {
  total_sekolah: number;
  sekolah_negeri: number;
  sekolah_swasta: number;
  total_kabupaten_kota: number;
  total_kecamatan: number;
  total_provinsi: number;
}

export interface OverviewDistributions {
  jenjang: OverviewDistributionItem[];
  status: OverviewDistributionItem[];
  bentuk: OverviewDistributionItem[];
}

export interface OverviewTopRegion {
  kabupaten: string;
  total_sekolah: number;
}

export interface OverviewRegionSummary {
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

export interface OverviewData {
  summary: OverviewSummary;
  distributions: OverviewDistributions;
  top_regions: OverviewTopRegion[];
  region_summary: OverviewRegionSummary;
}

export interface OverviewResponse {
  success: boolean;
  message: string;
  data: OverviewData;
}
