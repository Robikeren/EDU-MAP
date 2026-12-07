// Fungsi bantu untuk menghubungkan data statistik dengan GeoJSON.
//
// MASALAH: kode wilayah di dataset (contoh 020000 = Jawa Barat) BERBEDA dengan kode di GeoJSON
// (contoh 32 = Jawa Barat), dan penulisan namanya juga berbeda. Karena itu pencocokan
// dilakukan lewat NAMA yang dinormalisasi. Hasil yang tidak cocok dilaporkan, tidak diam-diam dibuang.

import { SEQUENTIAL_SCALE } from "../charts/chart_theme";

export interface RegionValue {
  name: string; // nama wilayah apa adanya dari data, contoh "PROV. D.K.I. JAKARTA"
  value: number;
  details?: Record<string, number>; // opsional: rincian per jenjang untuk tooltip
}

export interface JoinResult {
  /** key = id fitur GeoJSON (kolom "id", mis. "32" atau "91-A") */
  byFeatureId: Map<string, RegionValue>;
  /** nama di data yang tidak menemukan pasangan di GeoJSON */
  unmatchedRows: string[];
  /** nama provinsi di GeoJSON yang tidak punya data */
  unmatchedFeatures: string[];
}

// Alias: bentuk yang sudah dinormalisasi -> bentuk kanonik.
const ALIASES: Record<string, string> = {
  "DAERAH ISTIMEWA YOGYAKARTA": "DI YOGYAKARTA",
  "NANGGROE ACEH DARUSSALAM": "ACEH",
  "DAERAH KHUSUS IBUKOTA JAKARTA": "DKI JAKARTA",
  "BANGKA BELITUNG": "KEPULAUAN BANGKA BELITUNG",
  "KAB TOLI TOLI": "KAB TOLI TOLI",
  "KABUPATEN TOLI TOLI": "KAB TOLI TOLI",
  "KOTA PADANG SIDEMPUAN": "KOTA PADANGSIDEMPUAN",
  "KOTA PADANGSIDEMPUAN": "KOTA PADANGSIDEMPUAN",
};

/** "PROV. D.K.I. JAKARTA" -> "DKI JAKARTA", "Daerah Istimewa Yogyakarta" -> "DI YOGYAKARTA" */
export function normalizeRegionName(raw: string): string {
  let s = raw
    .toUpperCase()
    .replace(/\./g, " ") // "D.K.I." -> "D K I "
    .replace(/\b(PROVINSI|PROV)\b/g, " ")
    .replace(/\bKEP\b/g, "KEPULAUAN")
    .replace(/SUMATRA/g, "SUMATERA")
    .replace(/\s+/g, " ")
    .trim();
  // gabungkan huruf tunggal berurutan: "D K I JAKARTA" -> "DKI JAKARTA", "D I YOGYAKARTA" -> "DI YOGYAKARTA"
  s = s.replace(/\b([A-Z])((?: [A-Z])+)\b(?= |$)/g, (m) => m.replace(/ /g, ""));
  return ALIASES[s] ?? s;
}

interface FeatureLike {
  properties: { id?: string; PROVINSI?: string; [k: string]: unknown };
}

export function joinDataToGeoJSON(
  features: FeatureLike[],
  rows: RegionValue[],
  nameProp = "PROVINSI",
  idProp = "id"
): JoinResult {
  const featureByName = new Map<string, string>();
  features.forEach((f) => {
    const nm = String(f.properties[nameProp] ?? "");
    featureByName.set(normalizeRegionName(nm), String(f.properties[idProp]));
  });

  const byFeatureId = new Map<string, RegionValue>();
  const unmatchedRows: string[] = [];
  rows.forEach((r) => {
    const id = featureByName.get(normalizeRegionName(r.name));
    if (id) byFeatureId.set(id, r);
    else unmatchedRows.push(r.name);
  });

  const unmatchedFeatures = features
    .filter((f) => !byFeatureId.has(String(f.properties[idProp])))
    .map((f) => String(f.properties[nameProp]));

  return { byFeatureId, unmatchedRows, unmatchedFeatures };
}

/** Batas kelas berdasarkan kuantil. Dipilih karena sebaran jumlah sekolah sangat miring (Jawa Barat >> DIY). */
export function computeBreaks(values: number[], classes = SEQUENTIAL_SCALE.length): number[] {
  const v = values.filter((x) => Number.isFinite(x)).sort((a, b) => a - b);
  if (v.length === 0) return [];
  const breaks: number[] = [];
  for (let i = 1; i < classes; i++) {
    const idx = Math.min(v.length - 1, Math.floor((i / classes) * v.length));
    breaks.push(v[idx]);
  }
  return breaks; // panjang = classes - 1
}

export function colorForValue(value: number | undefined, breaks: number[], noData = "#e5e7eb"): string {
  if (value === undefined || !Number.isFinite(value)) return noData;
  let i = 0;
  while (i < breaks.length && value >= breaks[i]) i++;
  return SEQUENTIAL_SCALE[Math.min(i, SEQUENTIAL_SCALE.length - 1)];
}

/**
 * Kunci pencocokan kabupaten/kota. Jenis (KAB/KOTA) ikut dalam kunci karena banyak nama kembar
 * (mis. "Kab. Bandung" dan "Kota Bandung").
 *   "KAB. ADM. KEP. SERIBU"      -> "KAB KEPULAUAN SERIBU"
 *   "KOTA ADM. JAKARTA PUSAT"    -> "KOTA JAKARTA PUSAT"
 *   ("Bandung", "Kota")          -> "KOTA BANDUNG"   (jenis bisa diberikan terpisah, seperti di banyak GeoJSON)
 */


export function kabupatenKey(name: string, type?: string): string {
  let s = name
    .toUpperCase()
    .replace(/[.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const t = (type ?? "")
    .toUpperCase()
    .replace(/[.-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  let jenis = "";

  if (/^KOTA\b/.test(s) || /^KOTA\b/.test(t)) {
    jenis = "KOTA";
  } else if (/^(KABUPATEN|KAB)\b/.test(s) || /^(KABUPATEN|KAB)\b/.test(t)) {
    jenis = "KAB";
  }

  s = s
    .replace(/^(KABUPATEN|KAB|KOTA)\b\s*/, "")
    .replace(/\b(ADMINISTRASI|ADM)\b/g, " ")
    .replace(/\bKEP\b/g, "KEPULAUAN")
    .replace(/SUMATRA/g, "SUMATERA")
    .replace(/\s+/g, " ")
    .trim();

  const key = `${jenis} ${s}`.trim();

  const aliases: Record<string, string> = {
    "KAB TOLITOLI": "KAB TOLI TOLI",
    "KAB TOLI TOLI": "KAB TOLI TOLI",

    "KOTA PADANG SIDEMPUAN": "KOTA PADANGSIDIMPUAN",
    "KOTA PADANG SIDIMPUAN": "KOTA PADANGSIDIMPUAN",
    "KOTA PADANGSIDIMPUAN": "KOTA PADANGSIDIMPUAN",

    "KOTA PALANGKA RAYA": "KOTA PALANGKARAYA",
    "KOTA PALANGKARAYA": "KOTA PALANGKARAYA",

    "KOTA TANJUNG BALAI": "KOTA TANJUNGBALAI",
    "KOTA TANJUNGBALAI": "KOTA TANJUNGBALAI",
  };

  return aliases[key] ?? key;
}


export const INDONESIA_BOUNDS: [[number, number], [number, number]] = [
  [-11.5, 94.5],
  [6.5, 141.5],
];

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));
}
