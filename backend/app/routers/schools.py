
from fastapi import APIRouter, HTTPException, Query

from app.services.school_service import (
    get_school_list,
    get_school_detail,
    get_school_filter_options,
    get_school_count_by_region,
    get_school_count_by_level,
)
from app.utils.response import success_response
from app.utils.validators import (
    validate_page,
    validate_page_size,
    validate_filter,
)


router = APIRouter(
    prefix="/schools",
    tags=["Schools"],
)


@router.get("/")
def list_schools(
    jenjang: str | None = None,
    status: str | None = None,
    bentuk: str | None = None,
    jenis: str | None = None,
    jalur: str | None = None,
    kabupaten: str | None = None,
    kecamatan: str | None = None,
    search: str | None = None,
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
):
    data = get_school_list(
        jenjang=validate_filter(jenjang),
        status=validate_filter(status),
        bentuk=validate_filter(bentuk),
        jenis=validate_filter(jenis),
        jalur=validate_filter(jalur),
        kabupaten=validate_filter(kabupaten),
        kecamatan=validate_filter(kecamatan),
        search=validate_filter(search),
        page=validate_page(page),
        page_size=validate_page_size(page_size),
    )

    return success_response(
        data=data["items"],
        meta=data["pagination"],
        message="Data sekolah berhasil diambil",
    )


@router.get("/options")
def school_options():
    data = get_school_filter_options()

    return success_response(
        data=data,
        message="Pilihan filter berhasil diambil",
    )


@router.get("/statistics/levels")
def school_level_statistics():
    data = get_school_count_by_level()

    return success_response(
        data=data,
        message="Distribusi jenjang sekolah berhasil diambil",
    )


@router.get("/statistics/regions")
def school_region_statistics(
    kabupaten: str = Query(..., min_length=1),
):
    data = get_school_count_by_region(kabupaten)

    return success_response(
        data=data,
        message="Statistik sekolah wilayah berhasil diambil",
    )


@router.get("/{npsn}")
def school_detail(npsn: str):
    data = get_school_detail(npsn)

    if data is None:
        raise HTTPException(
            status_code=404,
            detail="Data sekolah tidak ditemukan",
        )

    return success_response(
        data=data,
        message="Detail sekolah berhasil diambil",
    )
