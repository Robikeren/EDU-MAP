"""
Membuat agregasi untuk grafik dari schools-clean.csv (data per sekolah).

Hasil: file TypeScript `school_aggregates.ts` yang dipakai demo_charts.tsx,
berisi jumlah sekolah menurut status, bentuk, jenjang, dan jenis.

Cara pakai (PowerShell, dari folder C:\\EDU-MAP):
  python visualization\\scripts\\build_school_aggregates.py data\\processed\\schools-clean.csv visualization\\charts\\school_aggregates.ts

Opsional, untuk validasi terhadap rekap kabupaten milik Anggota 1:
  python visualization\\scripts\\build_school_aggregates.py data\\processed\\schools-clean.csv visualization\\charts\\school_aggregates.ts data\\processed\\regional-aggregation.csv

Tidak perlu memasang library apa pun (hanya Python bawaan).
"""
import csv
import json
import sys
from collections import Counter, defaultdict

UNKNOWN = {"", "-", "TIDAK SPECIFIED", "TIDAK DIKETAHUI"}


def pretty(value: str) -> str:
    v = value.strip()
    if v.upper().startswith("PENDIDIKAN "):
        v = v[len("PENDIDIKAN "):]
    return v.title()


def main(src: str, out: str, check: str | None = None) -> None:
    seen = set()
    dup = 0
    total = 0
    status = Counter()
    bentuk = Counter()
    jenis = Counter()
    jenjang = Counter()
    status_jenjang = defaultdict(Counter)   # jenjang -> status -> n
    status_bentuk = defaultdict(Counter)    # bentuk  -> status -> n
    jenjang_bentuk = defaultdict(Counter)   # jenjang -> bentuk -> n
    unknown = Counter()

    with open(src, encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        reader.fieldnames = [h.strip().lower() for h in reader.fieldnames]
        needed = {"npsn", "bentuk", "jenis", "status", "jenjang"}
        missing = needed - set(reader.fieldnames)
        if missing:
            sys.exit(f"Kolom tidak ditemukan: {sorted(missing)}. Kolom yang ada: {reader.fieldnames}")
        for r in reader:
            npsn = (r["npsn"] or "").strip()
            if npsn:
                if npsn in seen:
                    dup += 1
                    continue
                seen.add(npsn)
            total += 1
            s = (r["status"] or "").strip().upper()
            b = (r["bentuk"] or "").strip().upper()
            j = (r["jenis"] or "").strip().upper()
            jj = (r["jenjang"] or "").strip().upper()
            for name, val in (("status", s), ("bentuk", b), ("jenis", j), ("jenjang", jj)):
                if val in UNKNOWN:
                    unknown[name] += 1
            status[s] += 1
            bentuk[b] += 1
            jenis[j] += 1
            jenjang[jj] += 1
            status_jenjang[jj][s] += 1
            status_bentuk[b][s] += 1
            jenjang_bentuk[jj][b] += 1

    def nv(counter, top=None):
        items = [(k, v) for k, v in counter.most_common() if k not in UNKNOWN]
        if top:
            items = items[:top]
        return [{"name": pretty(k) if k else "-", "value": v} for k, v in items]

    jenjang_order = [k for k, _ in jenjang.most_common() if k not in UNKNOWN]
    bentuk_top = [k for k, _ in bentuk.most_common(10) if k not in UNKNOWN]

    def grouped(cats, table):
        return {
            "categories": [pretty(c) if c.startswith("PENDIDIKAN") else c for c in cats],
            "series": [
                {"name": "Negeri", "data": [table[c].get("NEGERI", 0) for c in cats]},
                {"name": "Swasta", "data": [table[c].get("SWASTA", 0) for c in cats]},
            ],
        }

    treemap = [
        {
            "name": pretty(jj),
            "children": [
                {"name": b, "value": n}
                for b, n in jenjang_bentuk[jj].most_common()
                if b not in UNKNOWN
            ],
        }
        for jj in jenjang_order
    ]

    data = {
        "total": total,
        "duplicatesRemoved": dup,
        "unknown": dict(unknown),
        "status": [{"name": pretty(k), "value": v} for k, v in status.most_common() if k not in UNKNOWN],
        "statusByJenjang": grouped(jenjang_order, status_jenjang),
        "statusByBentuk": grouped(bentuk_top, status_bentuk),
        "treemapJenjangBentuk": treemap,
        "bentuk": nv(bentuk, 12),
        "jenis": nv(jenis, 12),
    }

    ts = (
        "// DIHASILKAN OTOMATIS oleh visualization/scripts/build_school_aggregates.py. Jangan edit manual.\n"
        "// Sumber: schools-clean.csv. Satuan: JUMLAH SEKOLAH (satuan pendidikan).\n"
        'import type { NameValue, SeriesData, TreemapNode } from "./chart_types";\n\n'
        "export interface SchoolAggregates {\n"
        "  total: number;\n  duplicatesRemoved: number;\n  unknown: Record<string, number>;\n"
        "  status: NameValue[];\n"
        "  statusByJenjang: { categories: string[]; series: SeriesData[] };\n"
        "  statusByBentuk: { categories: string[]; series: SeriesData[] };\n"
        "  treemapJenjangBentuk: TreemapNode[];\n"
        "  bentuk: NameValue[];\n  jenis: NameValue[];\n}\n\n"
        f"export const schoolAggregates: SchoolAggregates | null = {json.dumps(data, ensure_ascii=False, indent=1)};\n"
    )
    with open(out, "w", encoding="utf-8") as f:
        f.write(ts)

    print(f"Selesai. Sekolah dihitung: {total:,} | duplikat NPSN dibuang: {dup:,}")
    print("Status:", {k: v for k, v in status.items()})
    print("Nilai tidak jelas (kosong/-/TIDAK SPECIFIED/TIDAK DIKETAHUI):", dict(unknown))
    print("Hasil ditulis ke:", out)

    if check:
        with open(check, encoding="utf-8-sig", newline="") as f:
            ref = sum(int(r["total_sekolah"]) for r in csv.DictReader(f))
        selisih = total - ref
        print(f"\nValidasi: schools-clean = {total:,} | regional-aggregation = {ref:,} | selisih = {selisih:,}")
        print("OK, jumlahnya sama." if selisih == 0 else "PERHATIAN: jumlah berbeda. Tanyakan ke Anggota 1 sebelum dipakai.")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
