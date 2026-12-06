"""
Memeriksa file GeoJSON batas kabupaten/kota: nama kolom, jumlah fitur, dan seberapa banyak nama
yang cocok dengan data sekolah. Hasilnya dipakai untuk menyiapkan drill-down.

Cara pakai (PowerShell):
  python visualization\\scripts\\inspect_geojson.py FILE1.geojson [FILE2.geojson ...] --csv C:\\viz-test\\data-teman\\regional-aggregation.csv

Kalau file kabupaten dipecah beberapa bagian, tulis semua bagiannya.
Hanya memakai Python bawaan.
"""
import argparse
import csv
import json
import os
import re
from collections import Counter


def kabupaten_key(name, type_=""):
    s = re.sub(r"\s+", " ", str(name).upper().replace(".", " ")).strip()
    t = str(type_ or "").upper().replace(".", " ").strip()
    jenis = ""
    if re.match(r"^KOTA\b", s) or re.match(r"^KOTA\b", t):
        jenis = "KOTA"
    elif re.match(r"^(KABUPATEN|KAB)\b", s) or re.match(r"^(KABUPATEN|KAB)\b", t):
        jenis = "KAB"
    s = re.sub(r"^(KABUPATEN|KAB|KOTA)\b\s*", "", s)
    s = re.sub(r"\b(ADMINISTRASI|ADM)\b", " ", s)
    s = re.sub(r"\bKEP\b", "KEPULAUAN", s)
    s = s.replace("SUMATRA", "SUMATERA")
    s = re.sub(r"\s+", " ", s).strip()
    return f"{jenis} {s}".strip()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("files", nargs="+")
    ap.add_argument("--csv", help="regional-aggregation.csv untuk uji pencocokan nama")
    a = ap.parse_args()

    feats = []
    for p in a.files:
        mb = os.path.getsize(p) / 1e6
        with open(p, encoding="utf-8") as f:
            d = json.load(f)
        fs = d.get("features", [])
        print(f"{os.path.basename(p)}: {mb:.1f} MB, {len(fs)} fitur, tipe {d.get('type')}")
        feats += fs
    print(f"\nTOTAL fitur: {len(feats)} (target kabupaten/kota: 514)")
    print("Tipe geometri:", dict(Counter(f['geometry']['type'] for f in feats if f.get('geometry'))))

    keys = list(feats[0]["properties"].keys())
    print("\nKolom properti dan contoh nilai:")
    distinct = {}
    for k in keys:
        vals = [f["properties"].get(k) for f in feats]
        distinct[k] = len(set(map(str, vals)))
        print(f"  {k:<18} unik={distinct[k]:<5} contoh={[str(v) for v in vals[:3]]}")

    prov = [k for k, n in distinct.items() if 30 <= n <= 40]
    print("\nKemungkinan kolom PROVINSI (jumlah nilai unik 30-40):", prov or "tidak terdeteksi")

    if a.csv:
        with open(a.csv, encoding="utf-8-sig", newline="") as f:
            data = [r["kabupaten"].strip() for r in csv.DictReader(f)]
        dkeys = {kabupaten_key(n) for n in data}
        print(f"\nNama unik di data sekolah (setelah normalisasi): {len(dkeys)} dari {len(data)} baris")
        best = None
        strcols = [k for k in keys if isinstance(feats[0]['properties'].get(k), str)]
        for nk in strcols:
            for tk in [None] + strcols:
                if tk == nk:
                    continue
                gk = {kabupaten_key(f["properties"].get(nk, ""), f["properties"].get(tk, "") if tk else "") for f in feats}
                hit = len(dkeys & gk)
                if best is None or hit > best[0]:
                    best = (hit, nk, tk, gk)
        if best:
            hit, nk, tk, gk = best
            print(f"\nKombinasi terbaik: kolom nama = '{nk}', kolom jenis = '{tk}' -> cocok {hit} dari {len(dkeys)}")
            print("Contoh nama data yang TIDAK ditemukan di peta:", sorted(dkeys - gk)[:15])
            print("Contoh nama peta yang TIDAK ditemukan di data:", sorted(gk - dkeys)[:15])


if __name__ == "__main__":
    main()
