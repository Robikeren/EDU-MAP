
from app.data.loader import load_schools
from app.data.processor import (
    filter_schools,
    paginate_data,
    get_school_options,
)


def get_school_list(
    jenjang=None,
    status=None,
    bentuk=None,
    jenis=None,
    jalur=None,
    kabupaten=None,
    kecamatan=None,
    search=None,
    page=1,
    page_size=20,
):
    df = filter_schools(
        jenjang=jenjang,
        status=status,
        bentuk=bentuk,
        jenis=jenis,
        jalur=jalur,
        kabupaten=kabupaten,
        kecamatan=kecamatan,
        search=search,
    )

    return paginate_data(
        df,
        page=page,
        page_size=page_size,
    )


def get_school_detail(npsn: str):
    df = load_schools()

    result = df[
        df["npsn"] == str(npsn).strip()
    ]

    if result.empty:
        return None

    return result.iloc[0].to_dict()


def get_school_filter_options():
    return get_school_options()


def get_school_count_by_region(kabupaten: str):
    df = load_schools()

    result = df[
        df["kabupaten"].str.casefold()
        == kabupaten.strip().casefold()
    ]

    return {
        "kabupaten": kabupaten,
        "total_sekolah": int(len(result)),
    }


def get_school_count_by_level():
    df = load_schools()

    result = (
        df["jenjang"]
        .value_counts()
        .rename_axis("jenjang")
        .reset_index(name="jumlah")
    )

    return result.to_dict(orient="records")
