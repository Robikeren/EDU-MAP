
from pydantic import BaseModel, Field


class RegionItem(BaseModel):
    kode_wilayah: str
    nama_wilayah: str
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


class RegionalAggregationItem(BaseModel):
    kabupaten: str
    total_sekolah: int = Field(ge=0)


class RegionListResponse(BaseModel):
    total: int = Field(ge=0)
    items: list[RegionItem]


class RegionalAggregationResponse(BaseModel):
    total: int = Field(ge=0)
    items: list[RegionalAggregationItem]
