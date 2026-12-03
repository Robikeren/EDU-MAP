
from app.data.loader import (
    load_schools,
    load_regions,
    load_regional_aggregation,
)


def get_geographic_summary():
    schools = load_schools()
    regions = load_regions()
    aggregation = load_regional_aggregation()

    return {
        "total_sekolah": int(len(schools)),
        "total_provinsi": int(len(regions)),
        "total_kabupaten_kota": int(
            aggregation["kabupaten"].nunique()
        ),
        "total_kecamatan": int(
            schools["kecamatan"].nunique()
        ),
    }


def get_kabupaten_distribution(limit=None):
    df = load_regional_aggregation()

    df = df.sort_values(
        "total_sekolah",
        ascending=False,
    )

    if limit is not None:
        limit = max(1, min(int(limit), 514))
        df = df.head(limit)

    return df.to_dict(orient="records")


def get_kecamatan_distribution(kabupaten):
    df = load_schools()

    filtered = df[
        df["kabupaten"].str.casefold()
        == kabupaten.strip().casefold()
    ]

    result = (
        filtered.groupby("kecamatan")
        .size()
        .reset_index(name="total_sekolah")
        .sort_values("total_sekolah", ascending=False)
    )

    return result.to_dict(orient="records")


def get_kabupaten_detail(kabupaten):
    schools = load_schools()
    aggregation = load_regional_aggregation()

    keyword = kabupaten.strip().casefold()

    result = aggregation[
        aggregation["kabupaten"].str.casefold() == keyword
    ]

    if result.empty:
        return None

    school_data = schools[
        schools["kabupaten"].str.casefold() == keyword
    ]

    return {
        "kabupaten": result.iloc[0]["kabupaten"],
        "total_sekolah": int(
            result.iloc[0]["total_sekolah"]
        ),
        "total_kecamatan": int(
            school_data["kecamatan"].nunique()
        ),
    }


def get_kabupaten_level_distribution(kabupaten):
    df = load_schools()

    filtered = df[
        df["kabupaten"].str.casefold()
        == kabupaten.strip().casefold()
    ]

    result = (
        filtered.groupby("jenjang")
        .size()
        .reset_index(name="jumlah")
        .sort_values("jumlah", ascending=False)
    )

    return result.to_dict(orient="records")


def get_province_data():
    df = load_regions()

    return df.to_dict(orient="records")
