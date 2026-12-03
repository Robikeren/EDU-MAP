
from functools import lru_cache

import pandas as pd

from app.core.config import settings
from app.core.constants import (
    SCHOOL_COLUMNS,
    REGION_COLUMNS,
    REGIONAL_AGGREGATION_COLUMNS,
)


class DatasetError(Exception):
    pass


def _validate_file(path):
    if not path.exists():
        raise DatasetError(f"Dataset tidak ditemukan: {path}")

    if not path.is_file():
        raise DatasetError(f"Path bukan file: {path}")


def _read_csv(path, dtype=None):
    _validate_file(path)

    try:
        return pd.read_csv(
            path,
            encoding=settings.csv_encoding,
            dtype=dtype,
            low_memory=False,
        )
    except UnicodeDecodeError as exc:
        raise DatasetError(
            f"Encoding dataset tidak sesuai: {path.name}"
        ) from exc
    except pd.errors.ParserError as exc:
        raise DatasetError(
            f"Format CSV tidak valid: {path.name}"
        ) from exc
    except OSError as exc:
        raise DatasetError(
            f"Gagal membaca dataset: {path.name}"
        ) from exc


def _validate_columns(df, expected_columns, dataset_name):
    missing_columns = [
        column
        for column in expected_columns
        if column not in df.columns
    ]

    if missing_columns:
        raise DatasetError(
            f"Kolom wajib tidak ditemukan pada {dataset_name}: "
            f"{missing_columns}"
        )


@lru_cache(maxsize=1)
def load_schools():
    df = _read_csv(
        settings.schools_path,
        dtype={
            "npsn": "string",
        },
    )

    _validate_columns(
        df,
        SCHOOL_COLUMNS,
        "schools-clean.csv",
    )

    df["npsn"] = df["npsn"].str.strip()

    return df


@lru_cache(maxsize=1)
def load_regions():
    df = _read_csv(
        settings.regions_path,
        dtype={
            "kode_wilayah": "string",
        },
    )

    _validate_columns(
        df,
        REGION_COLUMNS,
        "regions-clean.csv",
    )

    df["kode_wilayah"] = (
        df["kode_wilayah"].str.strip()
    )

    return df


@lru_cache(maxsize=1)
def load_regional_aggregation():
    df = _read_csv(
        settings.regional_aggregation_path,
    )

    _validate_columns(
        df,
        REGIONAL_AGGREGATION_COLUMNS,
        "regional-aggregation.csv",
    )

    return df


def load_all_datasets():
    return {
        "schools": load_schools(),
        "regions": load_regions(),
        "regional_aggregation": load_regional_aggregation(),
    }


def clear_dataset_cache():
    load_schools.cache_clear()
    load_regions.cache_clear()
    load_regional_aggregation.cache_clear()


def get_dataset_info():
    datasets = load_all_datasets()

    return {
        name: {
            "rows": len(df),
            "columns": len(df.columns),
            "column_names": df.columns.tolist(),
        }
        for name, df in datasets.items()
    }
