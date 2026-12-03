
from pydantic import BaseModel, Field


class AnalysisDistributionItem(BaseModel):
    kategori: str
    jumlah: int = Field(ge=0)


class StatusComparisonItem(BaseModel):
    status: str
    jumlah: int = Field(ge=0)


class RegionalRankingItem(BaseModel):
    kabupaten: str
    total_sekolah: int = Field(ge=0)


class AnalysisSummary(BaseModel):
    total_sekolah: int = Field(ge=0)
    sekolah_negeri: int = Field(ge=0)
    sekolah_swasta: int = Field(ge=0)
    total_kabupaten_kota: int = Field(ge=0)


class AnalysisResponse(BaseModel):
    summary: AnalysisSummary
    jenjang: list[AnalysisDistributionItem]
    bentuk: list[AnalysisDistributionItem]
    jenis: list[AnalysisDistributionItem]
    jalur: list[AnalysisDistributionItem]
    status: list[StatusComparisonItem]
    regional_ranking: list[RegionalRankingItem]
