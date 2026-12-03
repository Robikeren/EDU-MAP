
from fastapi import HTTPException


def validate_page(page: int):
    if page < 1:
        raise HTTPException(
            status_code=400,
            detail="Nomor halaman minimal 1",
        )

    return page


def validate_page_size(page_size: int, maximum: int = 100):
    if page_size < 1:
        raise HTTPException(
            status_code=400,
            detail="Ukuran halaman minimal 1",
        )

    if page_size > maximum:
        raise HTTPException(
            status_code=400,
            detail=f"Ukuran halaman maksimal {maximum}",
        )

    return page_size


def validate_limit(limit: int, maximum: int = 100):
    if limit < 1:
        raise HTTPException(
            status_code=400,
            detail="Limit minimal 1",
        )

    if limit > maximum:
        raise HTTPException(
            status_code=400,
            detail=f"Limit maksimal {maximum}",
        )

    return limit


def validate_filter(value: str | None):
    if value is None:
        return None

    value = value.strip()

    if not value:
        return None

    return value
