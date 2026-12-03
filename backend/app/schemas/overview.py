
from pydantic import BaseModel, Field


class OverviewSummary(BaseModel):
    total_sekolah: int = Field(ge=0)
    sekolah_negeri: int = Field(ge=0)
    sekolah_swasta: int = Field(ge=0)
    total_kabupaten_kota: int = Field(ge=0)
    total_kecamatan: int = Field(ge=0)
    total_provinsi: int = Field(ge=0)


class DistributionItem(BaseModel):
    kategori: str
    jumlah: int = Field(ge=0)


class RegionSummary(BaseModel):
    tk_sederajat: int = Field(ge=0)
    kb_sederajat: int = Field(ge=0)
    tpa: int = Field(ge=0)
    sps: int = Field(ge=0)
    sd_sederajat: int = Field(ge=0)
    smp_sederajat: int = Field(ge=0)
    sma_sederajat: int = Field(ge=0)
    smk_sederajat: int = Field(ge=0)
    slb: int = Field(ge=0)
    total_peserta_didik: int = Field(ge=0)


class TopRegionItem(BaseModel):
    kabupaten: str
    total_sekolah: int = Field(ge=0)


class OverviewResponse(BaseModel):
    summary: OverviewSummary
    distributions: dict[str, list[DistributionItem]]
    top_regions: list[TopRegionItem]
    region_summary: RegionSummary
