
from fastapi import APIRouter

from app.services.overview_service import get_overview_data
from app.utils.response import success_response


router = APIRouter(
    prefix="/overview",
    tags=["Overview"],
)


@router.get("/")
def overview():
    data = get_overview_data()

    return success_response(
        data=data,
        message="Data overview berhasil diambil",
    )


@router.get("/summary")
def overview_summary():
    data = get_overview_data()["summary"]

    return success_response(
        data=data,
        message="Ringkasan statistik berhasil diambil",
    )


@router.get("/distributions")
def overview_distributions():
    data = get_overview_data()["distributions"]

    return success_response(
        data=data,
        message="Distribusi sekolah berhasil diambil",
    )


@router.get("/top-regions")
def overview_top_regions():
    data = get_overview_data()["top_regions"]

    return success_response(
        data=data,
        message="Peringkat wilayah berhasil diambil",
    )
