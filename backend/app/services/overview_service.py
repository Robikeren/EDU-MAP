
from app.data.processor import (
    get_school_summary,
    get_school_distribution,
    get_top_regions,
    get_region_summary,
)


def get_overview_data():
    return {
        "summary": get_school_summary(),
        "distributions": {
            "jenjang": get_school_distribution("jenjang"),
            "status": get_school_distribution("status"),
            "bentuk": get_school_distribution("bentuk"),
        },
        "top_regions": get_top_regions(10),
        "region_summary": get_region_summary(),
    }
