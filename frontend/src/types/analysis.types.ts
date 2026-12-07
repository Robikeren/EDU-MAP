
export interface AnalysisDistributionItem {
  kategori: string;
  jumlah: number;
}

export interface AnalysisSummary {
  total_sekolah: number;
  sekolah_negeri: number;
  sekolah_swasta: number;
  total_kabupaten_kota: number;
}

export interface AnalysisRegionalRanking {
  kabupaten: string;
  total_sekolah: number;
}

export interface AnalysisData {
  summary: AnalysisSummary;
  jenjang: AnalysisDistributionItem[];
  bentuk: AnalysisDistributionItem[];
  jenis: AnalysisDistributionItem[];
  jalur: AnalysisDistributionItem[];
  status: AnalysisDistributionItem[];
  regional_ranking: AnalysisRegionalRanking[];
}

export interface AnalysisResponse {
  success: boolean;
  message: string;
  data: AnalysisData;
}
