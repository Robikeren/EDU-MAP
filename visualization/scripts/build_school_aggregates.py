"""
Membuat agregasi untuk grafik dari schools-clean.csv (data per sekolah).

Hasil (ditulis di folder yang sama dengan file keluaran):
  - school_aggregates.ts : status, bentuk, jenjang, jenis, per kabupaten, top kecamatan
  - kecamatan_data.ts    : rincian kecamatan untuk setiap kabupaten (dipakai drill-down)

Cara pakai (PowerShell, dari folder C:\\EDU-MAP):
  python visualization\\scripts\\build_school_aggregates.py data\\processed\\schools-clean.csv visualization\\charts\\school_aggregates.ts

Opsional, validasi terhadap rekap kabupaten milik Anggota 1:
  python visualization\\scripts\\build_school_aggregates.py <schools-clean.csv> <keluaran.ts> <regional-aggregation.csv>

Hanya memakai Python bawaan (tanpa library tambahan).
"""
import csv
import json
import os
import sys
from collections import Counter, defaultdict

UNKNOWN = {"", "-", "TIDAK SPECIFIED", "TIDAK DIKETAHUI"}


def pretty(value: str) -> str:
    v = value.strip()
    if v.upper().startswith("PENDIDIKAN "):
        v = v[len("PENDIDIKAN "):]
    return v.title()


def short_name(value: str) -> str:
    """'KEC. MANDIRAJA' -> 'Mandiraja', 'KAB. BANJARNEGARA' -> 'Kab. Banjarnegara'."""
    v = value.strip()
    if v.upper().startswith("KEC. "):
        v = v[5:]
    return v.title()


def main(src: str, out: str, check: str | None = None) -> None:
    seen = set()
    dup = 0
    total = 0
    status, bentuk, jenis, jenjang = Counter(), Counter(), Counter(), Counter()
    status_jenjang = defaultdict(Counter)
    status_bentuk = defaultdict(Counter)
    jenjang_bentuk = defaultdict(Counter)
    kab_status = defaultdict(Counter)
    kab_jenjang = defaultdict(Counter)
    kec_status = defaultdict(lambda: defaultdict(Counter))  # kab -> kec -> status
    unknown = Counter()

    with open(src, encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        reader.fieldnames = [h.strip().lower() for h in reader.fieldnames]
        needed = {"npsn", "bentuk", "jenis", "status", "jenjang", "kabupaten", "kecamatan"}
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
            kab = (r["kabupaten"] or "").strip().upper()
            kec = (r["kecamatan"] or "").strip().upper()
            for name, val in (("status", s), ("bentuk", b), ("jenis", j), ("jenjang", jj),
                              ("kabupaten", kab), ("kecamatan", kec)):
                if val in UNKNOWN:
                    unknown[name] += 1
            status[s] += 1
            bentuk[b] += 1
            jenis[j] += 1
            jenjang[jj] += 1
            status_jenjang[jj][s] += 1
            status_bentuk[b][s] += 1
            jenjang_bentuk[jj][b] += 1
            if kab not in UNKNOWN:
                kab_status[kab][s] += 1
                kab_jenjang[kab][pretty(jj) if jj else "-"] += 1
                if kec not in UNKNOWN:
                    kec_status[kab][kec][s] += 1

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
        {"name": pretty(jj),
         "children": [{"name": b, "value": n} for b, n in jenjang_bentuk[jj].most_common() if b not in UNKNOWN]}
        for jj in jenjang_order
    ]

    # --- per kabupaten ---
    kabupaten_rows = []
    for kab, c in kab_status.items():
        kabupaten_rows.append({
            "name": kab,
            "total": sum(c.values()),
            "negeri": c.get("NEGERI", 0),
            "swasta": c.get("SWASTA", 0),
            "jenjang": dict(kab_jenjang[kab]),
        })
    kabupaten_rows.sort(key=lambda x: -x["total"])

    # --- per kecamatan (dipisah ke file lain karena besar) ---
    kecamatan = {}
    flat = []
    for kab, kecs in kec_status.items():
        rows = []
        for kec, c in kecs.items():
            t, n, sw = sum(c.values()), c.get("NEGERI", 0), c.get("SWASTA", 0)
            rows.append([kec, t, n, sw])
            flat.append((t, f"{short_name(kec)} ({short_name(kab)})"))
        rows.sort(key=lambda x: -x[1])
        kecamatan[kab] = rows
    flat.sort(reverse=True)
    top_kecamatan = [{"name": nm, "value": t} for t, nm in flat[:10]]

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
        "kabupaten": kabupaten_rows,
        "topKecamatan": top_kecamatan,
    }

    header = (
        "// DIHASILKAN OTOMATIS oleh visualization/scripts/build_school_aggregates.py. Jangan edit manual.\n"
        "// Sumber: schools-clean.csv. Satuan: JUMLAH SEKOLAH (satuan pendidikan).\n"
    )
    ts = (
        header
        + 'import type { NameValue, SeriesData, TreemapNode } from "./chart_types";\n\n'
        "export interface KabupatenRow {\n"
        "  name: string; // nama asli di CSV, contoh \"KAB. BANJARNEGARA\"\n"
        "  total: number; negeri: number; swasta: number;\n"
        "  jenjang: Record<string, number>;\n}\n\n"
        "export interface SchoolAggregates {\n"
        "  total: number;\n  duplicatesRemoved: number;\n  unknown: Record<string, number>;\n"
        "  status: NameValue[];\n"
        "  statusByJenjang: { categories: string[]; series: SeriesData[] };\n"
        "  statusByBentuk: { categories: string[]; series: SeriesData[] };\n"
        "  treemapJenjangBentuk: TreemapNode[];\n"
        "  bentuk: NameValue[];\n  jenis: NameValue[];\n"
        "  kabupaten: KabupatenRow[];\n  topKecamatan: NameValue[];\n}\n\n"
        f"export const schoolAggregates: SchoolAggregates | null = {json.dumps(data, ensure_ascii=False, separators=(',', ':'))};\n"
    )
    with open(out, "w", encoding="utf-8") as f:
        f.write(ts)

    kec_out = os.path.join(os.path.dirname(os.path.abspath(out)), "kecamatan_data.ts")
    kts = (
        header
        + "// Rincian kecamatan per kabupaten. Format baris: [nama kecamatan, total, negeri, swasta]\n"
        "export type KecamatanRow = [string, number, number, number];\n\n"
        f"export const kecamatanByKabupaten: Record<string, KecamatanRow[]> = {json.dumps(kecamatan, ensure_ascii=False, separators=(',', ':'))};\n"
    )
    with open(kec_out, "w", encoding="utf-8") as f:
        f.write(kts)

    print(f"Selesai. Sekolah dihitung: {total:,} | duplikat NPSN dibuang: {dup:,}")
    print("Status:", dict(status))
    print(f"Kabupaten/kota: {len(kabupaten_rows)} | kecamatan: {sum(len(v) for v in kecamatan.values()):,}")
    print("Nilai tidak jelas (kosong/-/TIDAK SPECIFIED/TIDAK DIKETAHUI):", dict(unknown))
    print("Hasil ditulis ke:", out, "dan", kec_out)

    if check:
        with open(check, encoding="utf-8-sig", newline="") as f:
            ref = {r["kabupaten"].strip().upper(): int(r["total_sekolah"]) for r in csv.DictReader(f)}
        mine = {r["name"]: r["total"] for r in kabupaten_rows}
        beda = [(k, mine.get(k), v) for k, v in ref.items() if mine.get(k) != v]
        print(f"\nValidasi: schools-clean = {total:,} | regional-aggregation = {sum(ref.values()):,}")
        print(f"Kabupaten/kota yang angkanya berbeda: {len(beda)} dari {len(ref)}")
        for k, a, b in beda[:10]:
            print(f"   {k}: hitungan saya {a} vs rekap {b}")
        ok = total == sum(ref.values()) and not beda
        print("OK, jumlahnya sama persis." if ok else "PERHATIAN: ada perbedaan. Tanyakan ke Anggota 1 sebelum dipakai.")


if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None)
