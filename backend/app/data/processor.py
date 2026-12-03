
import pandas as pd

from app.core.constants import (
    DEFAULT_PAGE,
    DEFAULT_PAGE_SIZE,
    MAX_PAGE_SIZE,
)
from app.data.loader import (
    load_schools,
    load_regions,
    load_regional_aggregation,
)


def get_school_summary():
    df = load_schools()

    return {
        "total_sekolah": int(len(df)),
        "sekolah_negeri": int((df["status"] == "NEGERI").sum()),
        "sekolah_swasta": int((df["status"] == "SWASTA").sum()),
        "total_kabupaten_kota": int(df["kabupaten"].nunique()),
        "total_kecamatan": int(df["kecamatan"].nunique()),
        "total_provinsi": int(len(load_regions())),
    }


def get_distribution(df, column, label="kategori"):
    result = (
        df[column]
        .value_counts(dropna=False)
        .rename_axis(label)
        .reset_index(name="jumlah")
    )

    return result.to_dict(orient="records")


def get_school_distribution(column):
    df = load_schools()

    return get_distribution(df, column)


def get_top_regions(limit=10):
    df = load_regional_aggregation()

    limit = max(1, min(limit, 100))

    result = (
        df.sort_values("total_sekolah", ascending=False)
        .head(limit)
        .reset_index(drop=True)
    )

    return result.to_dict(orient="records")


def get_region_summary():
    df = load_regions()

    columns = [
        "tk_sederajat",
        "kb_sederajat",
        "tpa",
        "sps",
        "sd_sederajat",
        "smp_sederajat",
        "sma_sederajat",
        "smk_sederajat",
        "slb",
        "total_peserta_didik",
    ]

    return {
        column: int(df[column].sum())
        for column in columns
    }


def filter_schools(
    jenjang=None,
    status=None,
    bentuk=None,
    jenis=None,
    jalur=None,
    kabupaten=None,
    kecamatan=None,
    search=None,
):
    df = load_schools()

    filters = {
        "jenjang": jenjang,
        "status": status,
        "bentuk": bentuk,
        "jenis": jenis,
        "jalur": jalur,
        "kabupaten": kabupaten,
        "kecamatan": kecamatan,
    }

    for column, value in filters.items():
        if value:
            df = df[df[column].str.casefold() == value.strip().casefold()]

    if search:
        keyword = search.strip()

        searchable = [
            "npsn",
            "nama",
            "kabupaten",
            "kecamatan",
            "kelurahan",
            "alamat",
        ]

        mask = df[searchable].apply(
            lambda column: column.str.contains(
                keyword,
                case=False,
                na=False,
                regex=False,
            )
        ).any(axis=1)

        df = df[mask]

    return df


def paginate_data(
    df,
    page=DEFAULT_PAGE,
    page_size=DEFAULT_PAGE_SIZE,
):
    page = max(1, int(page))
    page_size = max(1, min(int(page_size), MAX_PAGE_SIZE))

    total = len(df)
    total_pages = (total + page_size - 1) // page_size

    start = (page - 1) * page_size
    end = start + page_size

    return {
        "items": df.iloc[start:end].to_dict(orient="records"),
        "pagination": {
            "page": page,
            "page_size": page_size,
            "total_data": total,
            "total_pages": total_pages,
        },
    }


def get_school_options():
    df = load_schools()

    columns = [
        "jenjang",
        "status",
        "bentuk",
        "jenis",
        "jalur",
        "kabupaten",
        "kecamatan",
    ]

    return {
        column: sorted(df[column].dropna().unique().tolist())
        for column in columns
    }


def get_region_list():
    df = load_regions()

    return df[
        ["kode_wilayah", "nama_wilayah"]
    ].to_dict(orient="records")


def get_dataset_statistics():
    schools = load_schools()
    regions = load_regions()
    aggregation = load_regional_aggregation()

    return {
        "schools": {
            "total_rows": int(len(schools)),
            "total_columns": int(len(schools.columns)),
            "missing_values": int(schools.isna().sum().sum()),
            "duplicate_npsn": int(schools["npsn"].duplicated().sum()),
        },
        "regions": {
            "total_rows": int(len(regions)),
            "total_columns": int(len(regions.columns)),
        },
        "regional_aggregation": {
            "total_rows": int(len(aggregation)),
            "total_columns": int(len(aggregation.columns)),
        },
    }
