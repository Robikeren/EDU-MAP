
from typing import Any


def success_response(
    data: Any = None,
    message: str = "Berhasil",
    meta: dict | None = None,
):
    response = {
        "success": True,
        "message": message,
        "data": data,
    }

    if meta is not None:
        response["meta"] = meta

    return response


def error_response(
    message: str = "Terjadi kesalahan",
    errors: Any = None,
):
    response = {
        "success": False,
        "message": message,
        "data": None,
    }

    if errors is not None:
        response["errors"] = errors

    return response
