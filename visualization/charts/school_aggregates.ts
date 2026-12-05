// DIHASILKAN OTOMATIS oleh visualization/scripts/build_school_aggregates.py. Jangan edit manual.
// Sumber: schools-clean.csv. Satuan: JUMLAH SEKOLAH (satuan pendidikan).
import type { NameValue, SeriesData, TreemapNode } from "./chart_types";

export interface SchoolAggregates {
  total: number;
  duplicatesRemoved: number;
  unknown: Record<string, number>;
  status: NameValue[];
  statusByJenjang: { categories: string[]; series: SeriesData[] };
  statusByBentuk: { categories: string[]; series: SeriesData[] };
  treemapJenjangBentuk: TreemapNode[];
  bentuk: NameValue[];
  jenis: NameValue[];
}

export const schoolAggregates: SchoolAggregates | null = {
 "total": 555460,
 "duplicatesRemoved": 0,
 "unknown": {
  "jenis": 166811
 },
 "status": [
  {
   "name": "Swasta",
   "value": 377239
  },
  {
   "name": "Negeri",
   "value": 178221
  }
 ],
 "statusByJenjang": {
  "categories": [
   "Anak Usia Dini",
   "Dasar",
   "Menengah",
   "Kemasyarakatan"
  ],
  "series": [
   {
    "name": "Negeri",
    "data": [
     8433,
     156533,
     12672,
     583
    ]
   },
   {
    "name": "Swasta",
    "data": [
     235002,
     85204,
     30586,
     26447
    ]
   }
  ]
 },
 "statusByBentuk": {
  "categories": [
   "SD",
   "TK",
   "KB",
   "SMP",
   "RA",
   "MI",
   "MTS",
   "SPS",
   "SMA",
   "SMK"
  ],
  "series": [
   {
    "name": "Negeri",
    "data": [
     128951,
     8109,
     242,
     24318,
     0,
     1721,
     1536,
     51,
     7330,
     3809
    ]
   },
   {
    "name": "Swasta",
    "data": [
     20771,
     94780,
     83050,
     19976,
     31416,
     25399,
     18219,
     19653,
     7901,
     10653
    ]
   }
  ]
 },
 "treemapJenjangBentuk": [
  {
   "name": "Anak Usia Dini",
   "children": [
    {
     "name": "TK",
     "value": 102889
    },
    {
     "name": "KB",
     "value": 83292
    },
    {
     "name": "RA",
     "value": 31416
    },
    {
     "name": "SPS",
     "value": 19704
    },
    {
     "name": "PAUDQ",
     "value": 3076
    },
    {
     "name": "TPA",
     "value": 2674
    },
    {
     "name": "PRATAMA WIDYALAYA",
     "value": 114
    },
    {
     "name": "SPK TK",
     "value": 100
    },
    {
     "name": "TAMAN SEMINARI",
     "value": 74
    },
    {
     "name": "SPK KB",
     "value": 49
    },
    {
     "name": "NAVA DHAMMASEKHA",
     "value": 47
    }
   ]
  },
  {
   "name": "Dasar",
   "children": [
    {
     "name": "SD",
     "value": 149722
    },
    {
     "name": "SMP",
     "value": 44294
    },
    {
     "name": "MI",
     "value": 27120
    },
    {
     "name": "MTS",
     "value": 19755
    },
    {
     "name": "SPK SD",
     "value": 197
    },
    {
     "name": "SPK SMP",
     "value": 171
    },
    {
     "name": "SPM WUSTHA",
     "value": 153
    },
    {
     "name": "SMPTK",
     "value": 138
    },
    {
     "name": "SDTK",
     "value": 88
    },
    {
     "name": "PDF WUSTHA",
     "value": 56
    },
    {
     "name": "ADI WIDYALAYA",
     "value": 18
    },
    {
     "name": "MADYAMA WIDYALAYA",
     "value": 11
    },
    {
     "name": "MULA DHAMMASEKHA",
     "value": 6
    },
    {
     "name": "SPM ULA",
     "value": 6
    },
    {
     "name": "PDF ULA",
     "value": 1
    },
    {
     "name": "SDLB",
     "value": 1
    }
   ]
  },
  {
   "name": "Menengah",
   "children": [
    {
     "name": "SMA",
     "value": 15231
    },
    {
     "name": "SMK",
     "value": 14462
    },
    {
     "name": "MA",
     "value": 10402
    },
    {
     "name": "SLB",
     "value": 2472
    },
    {
     "name": "SPM ULYA",
     "value": 165
    },
    {
     "name": "SMTK",
     "value": 156
    },
    {
     "name": "SPK SMA",
     "value": 135
    },
    {
     "name": "SMAK",
     "value": 77
    },
    {
     "name": "PDF ULYA",
     "value": 70
    },
    {
     "name": "SMAG.K",
     "value": 48
    },
    {
     "name": "SEKOLAH NASIONAL TERINTEGRASI",
     "value": 18
    },
    {
     "name": "MAK",
     "value": 11
    },
    {
     "name": "UTAMA WIDYALAYA",
     "value": 5
    },
    {
     "name": "UTAMA WIDYALAYA KEJURUAN",
     "value": 5
    },
    {
     "name": "UTTAMA DHAMMASEKHA",
     "value": 1
    }
   ]
  },
  {
   "name": "Kemasyarakatan",
   "children": [
    {
     "name": "KURSUS",
     "value": 12870
    },
    {
     "name": "PKBM",
     "value": 11330
    },
    {
     "name": "PONDOK PESANTREN",
     "value": 1889
    },
    {
     "name": "SKB",
     "value": 511
    },
    {
     "name": "SPM ULYA",
     "value": 144
    },
    {
     "name": "SPM WUSTHA",
     "value": 134
    },
    {
     "name": "PDF ULYA",
     "value": 73
    },
    {
     "name": "PDF WUSTHA",
     "value": 71
    },
    {
     "name": "SPM ULA",
     "value": 5
    },
    {
     "name": "PDF ULA",
     "value": 3
    }
   ]
  }
 ],
 "bentuk": [
  {
   "name": "Sd",
   "value": 149722
  },
  {
   "name": "Tk",
   "value": 102889
  },
  {
   "name": "Kb",
   "value": 83292
  },
  {
   "name": "Smp",
   "value": 44294
  },
  {
   "name": "Ra",
   "value": 31416
  },
  {
   "name": "Mi",
   "value": 27120
  },
  {
   "name": "Mts",
   "value": 19755
  },
  {
   "name": "Sps",
   "value": 19704
  },
  {
   "name": "Sma",
   "value": 15231
  },
  {
   "name": "Smk",
   "value": 14462
  },
  {
   "name": "Kursus",
   "value": 12870
  },
  {
   "name": "Pkbm",
   "value": 11330
  }
 ],
 "jenis": [
  {
   "name": "Umum",
   "value": 371273
  },
  {
   "name": "Kejuruan",
   "value": 14473
  },
  {
   "name": "Khusus",
   "value": 2473
  },
  {
   "name": "Keagamaan",
   "value": 430
  }
 ]
};
