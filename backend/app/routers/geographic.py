
from fastapi import APIRouter, HTTPException, Query

from app.services.geographic_service import (
    get_geographic_summary,
    get_kabupaten_distribution,
    get_kecamatan_distribution,
    get_kabupaten_detail,
    get_kabupaten_level_distribution,
    get_province_data,
)
from app.utils.response import success_response
from app.utils.validators import validate_limit


router = APIRouter(
    prefix="/geographic",
    tags=["Geographic Analysis"],
)


@router.get("/")
def geographic_summary():
    data = get_geographic_summary()

    return success_response(
        data=data,
        message="Ringkasan geografis berhasil diambil",
    )


@router.get("/provinces")
def province_data():
    data = get_province_data()

    return success_response(
        data=data,
        message="Data provinsi berhasil diambil",
    )


@router.get("/kabupaten")
def kabupaten_distribution(
    limit: int | None = Query(default=None, ge=1, le=514),
):
    data = get_kabupaten_distribution(limit)

    return success_response(
        data=data,
        message="Distribusi kabupaten/kota berhasil diambil",
    )


@router.get("/kabupaten/{kabupaten}")
def kabupaten_detail(kabupaten: str):
    data = get_kabupaten_detail(kabupaten)

    if data is None:
        raise HTTPException(
            status_code=404,
            detail="Data kabupaten/kota tidak ditemukan",
        )

    return success_response(
        data=data,
        message="Detail kabupaten/kota berhasil diambil",
    )


@router.get("/kabupaten/{kabupaten}/kecamatan")
def kecamatan_distribution(kabupaten: str):
    data = get_kecamatan_distribution(kabupaten)

    return success_response(
        data=data,
        message="Distribusi kecamatan berhasil diambil",
    )


@router.get("/kabupaten/{kabupaten}/levels")
def kabupaten_level_distribution(kabupaten: str):
    data = get_kabupaten_level_distribution(kabupaten)

    return success_response(
        data=data,
        message="Distribusi jenjang kabupaten/kota berhasil diambil",
    )
