
from fastapi import APIRouter, Query

from app.services.analysis_service import (
    get_analysis_data,
    get_analysis_summary,
    get_analysis_distributions,
    get_regional_ranking,
    get_school_status_comparison,
)
from app.utils.response import success_response
from app.utils.validators import validate_limit


router = APIRouter(
    prefix="/analysis",
    tags=["Analysis"],
)


@router.get("/")
def analysis(
    limit: int = Query(default=10, ge=1, le=100),
):
    data = get_analysis_data(
        validate_limit(limit)
    )

    return success_response(
        data=data,
        message="Data analisis berhasil diambil",
    )


@router.get("/summary")
def analysis_summary():
    data = get_analysis_summary()

    return success_response(
        data=data,
        message="Ringkasan analisis berhasil diambil",
    )


@router.get("/distributions")
def analysis_distributions():
    data = get_analysis_distributions()

    return success_response(
        data=data,
        message="Distribusi analisis berhasil diambil",
    )


@router.get("/status-comparison")
def status_comparison():
    data = get_school_status_comparison()

    return success_response(
        data=data,
        message="Perbandingan status sekolah berhasil diambil",
    )


@router.get("/regional-ranking")
def regional_ranking(
    limit: int = Query(default=10, ge=1, le=100),
):
    data = get_regional_ranking(
        validate_limit(limit)
    )

    return success_response(
        data=data,
        message="Peringkat wilayah berhasil diambil",
    )
