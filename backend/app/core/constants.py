
SCHOOL_COLUMNS = [
    "npsn",
    "nama",
    "bentuk",
    "jenis",
    "status",
    "jenjang",
    "kabupaten",
    "kecamatan",
    "kelurahan",
    "alamat",
    "jalur",
    "pembina",
]

REGION_COLUMNS = [
    "kode_wilayah",
    "nama_wilayah",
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

REGIONAL_AGGREGATION_COLUMNS = [
    "kabupaten",
    "total_sekolah",
]

SCHOOL_CATEGORICAL_COLUMNS = [
    "bentuk",
    "jenis",
    "status",
    "jenjang",
    "kabupaten",
    "kecamatan",
    "kelurahan",
    "jalur",
    "pembina",
]

SCHOOL_SEARCHABLE_COLUMNS = [
    "npsn",
    "nama",
    "kabupaten",
    "kecamatan",
    "kelurahan",
    "alamat",
]

REGION_NUMERIC_COLUMNS = [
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

SCHOOL_STATUS_CATEGORIES = [
    "Negeri",
    "Swasta",
]

SCHOOL_LEVEL_CATEGORIES = [
    "TK",
    "KB",
    "TPA",
    "SPS",
    "SD",
    "SMP",
    "SMA",
    "SMK",
    "SLB",
]

DEFAULT_PAGE = 1
DEFAULT_PAGE_SIZE = 20
MAX_PAGE_SIZE = 100

DATASET_NAMES = {
    "schools": "schools-clean.csv",
    "regions": "regions-clean.csv",
    "regional_aggregation": "regional-aggregation.csv",
}
