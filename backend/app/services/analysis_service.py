
from app.data.processor import (
    get_school_summary,
    get_school_distribution,
    get_top_regions,
)


def get_analysis_summary():
    summary = get_school_summary()

    return {
        "total_sekolah": summary["total_sekolah"],
        "sekolah_negeri": summary["sekolah_negeri"],
        "sekolah_swasta": summary["sekolah_swasta"],
        "total_kabupaten_kota": summary["total_kabupaten_kota"],
    }


def get_analysis_distributions():
    return {
        "jenjang": get_school_distribution("jenjang"),
        "bentuk": get_school_distribution("bentuk"),
        "jenis": get_school_distribution("jenis"),
        "jalur": get_school_distribution("jalur"),
        "status": get_school_distribution("status"),
    }


def get_regional_ranking(limit=10):
    return get_top_regions(limit)


def get_analysis_data(limit=10):
    distributions = get_analysis_distributions()

    return {
        "summary": get_analysis_summary(),
        "jenjang": distributions["jenjang"],
        "bentuk": distributions["bentuk"],
        "jenis": distributions["jenis"],
        "jalur": distributions["jalur"],
        "status": distributions["status"],
        "regional_ranking": get_regional_ranking(limit),
    }


def get_school_status_comparison():
    data = get_school_distribution("status")

    return [
        {
            "status": item["kategori"],
            "jumlah": item["jumlah"],
        }
        for item in data
    ]


def get_school_level_comparison():
    return get_school_distribution("jenjang")


def get_school_type_comparison():
    return get_school_distribution("bentuk")
