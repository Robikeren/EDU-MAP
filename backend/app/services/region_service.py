
from app.data.processor import (
    get_region_list,
    get_top_regions,
)
from app.data.loader import load_regions, load_regional_aggregation


def get_all_regions():
    return get_region_list()


def get_region_detail(kode_wilayah: str):
    df = load_regions()

    result = df[
        df["kode_wilayah"] == str(kode_wilayah).strip()
    ]

    if result.empty:
        return None

    return result.iloc[0].to_dict()


def get_regional_aggregation(limit: int | None = None):
    df = load_regional_aggregation()

    df = df.sort_values(
        "total_sekolah",
        ascending=False,
    )

    if limit is not None:
        limit = max(1, min(int(limit), 100))
        df = df.head(limit)

    return df.to_dict(orient="records")


def get_region_statistics():
    df = load_regions()

    return {
        "total_provinsi": int(len(df)),
        "total_peserta_didik": int(
            df["total_peserta_didik"].sum()
        ),
        "total_sd_sederajat": int(
            df["sd_sederajat"].sum()
        ),
        "total_smp_sederajat": int(
            df["smp_sederajat"].sum()
        ),
        "total_sma_sederajat": int(
            df["sma_sederajat"].sum()
        ),
        "total_smk_sederajat": int(
            df["smk_sederajat"].sum()
        ),
    }


def get_region_ranking(limit: int = 10):
    return get_top_regions(limit)
