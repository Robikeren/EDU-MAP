
from fastapi import APIRouter, HTTPException, Query

from app.services.region_service import (
    get_all_regions,
    get_region_detail,
    get_regional_aggregation,
    get_region_statistics,
    get_region_ranking,
)
from app.utils.response import success_response
from app.utils.validators import validate_limit


router = APIRouter(
    prefix="/regions",
    tags=["Regions"],
)


@router.get("/")
def list_regions():
    data = get_all_regions()

    return success_response(
        data=data,
        message="Daftar provinsi berhasil diambil",
    )


@router.get("/statistics")
def region_statistics():
    data = get_region_statistics()

    return success_response(
        data=data,
        message="Statistik wilayah berhasil diambil",
    )


@router.get("/aggregation")
def region_aggregation(
    limit: int | None = Query(default=None, ge=1, le=514),
):
    data = get_regional_aggregation(limit)

    return success_response(
        data=data,
        message="Agregasi kabupaten/kota berhasil diambil",
    )


@router.get("/ranking")
def region_ranking(
    limit: int = Query(default=10, ge=1, le=100),
):
    data = get_region_ranking(
        validate_limit(limit)
    )

    return success_response(
        data=data,
        message="Peringkat wilayah berhasil diambil",
    )


@router.get("/{kode_wilayah}")
def region_detail(kode_wilayah: str):
    data = get_region_detail(kode_wilayah)

    if data is None:
        raise HTTPException(
            status_code=404,
            detail="Data provinsi tidak ditemukan",
        )

    return success_response(
        data=data,
        message="Detail provinsi berhasil diambil",
    )
