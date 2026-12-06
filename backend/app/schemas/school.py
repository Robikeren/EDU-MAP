
from pydantic import BaseModel, Field, ConfigDict


class SchoolItem(BaseModel):
    model_config = ConfigDict(extra="ignore")

    npsn: str
    nama: str
    bentuk: str
    jenis: str
    status: str
    jenjang: str
    kabupaten: str
    kecamatan: str
    kelurahan: str
    alamat: str
    jalur: str
    pembina: str


class SchoolFilter(BaseModel):
    jenjang: str | None = None
    status: str | None = None
    bentuk: str | None = None
    jenis: str | None = None
    jalur: str | None = None
    kabupaten: str | None = None
    kecamatan: str | None = None
    search: str | None = None


class PaginationMeta(BaseModel):
    page: int = Field(ge=1)
    page_size: int = Field(ge=1)
    total_data: int = Field(ge=0)
    total_pages: int = Field(ge=0)


class SchoolListResponse(BaseModel):
    items: list[SchoolItem]
    pagination: PaginationMeta


class SchoolOptionsResponse(BaseModel):
    jenjang: list[str]
    status: list[str]
    bentuk: list[str]
    jenis: list[str]
    jalur: list[str]
    kabupaten: list[str]
    kecamatan: list[str]
