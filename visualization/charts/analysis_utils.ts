// Fungsi hitung untuk menjawab pertanyaan analitik (Bab 2.2 dokumen proyek).
import type { NameValue } from "./chart_types";
import type { KabupatenRow } from "./school_aggregates";

export interface CompositionRow {
  label: string;
  jenjang: number[]; // jumlah per jenjang, urutan sama untuk semua baris
}

/**
 * Pertanyaan 7: wilayah dengan komposisi jenjang relatif tidak seimbang.
 * Ukuran: selisih komposisi wilayah dari komposisi nasional (Total Variation Distance), dalam poin persen.
 *   0   = komposisi sama persis dengan rata-rata nasional
 *   makin besar = makin berbeda dari komposisi nasional
 * Memakai pembanding nasional karena jumlah murid antarjenjang memang tidak sama (SD selalu besar),
 * jadi "tidak seimbang" lebih bermakna bila dibandingkan dengan pola nasional.
 */
export function compositionImbalance(rows: CompositionRow[]): NameValue[] {
  const k = rows[0]?.jenjang.length ?? 0;
  const nat = new Array(k).fill(0);
  rows.forEach((r) => r.jenjang.forEach((v, i) => (nat[i] += v)));
  const natTotal = nat.reduce((a, b) => a + b, 0) || 1;
  const natShare = nat.map((v) => v / natTotal);
  return rows
    .map((r) => {
      const t = r.jenjang.reduce((a, b) => a + b, 0) || 1;
      const tvd = 0.5 * r.jenjang.reduce((s, v, i) => s + Math.abs(v / t - natShare[i]), 0);
      return { name: r.label, value: +(tvd * 100).toFixed(1) };
    })
    .sort((a, b) => b.value - a.value);
}

/**
 * Pertanyaan 3: porsi sekolah swasta per kabupaten/kota (persen).
 * minSekolah membuang wilayah yang terlalu kecil agar persentase tidak menyesatkan.
 */
export function swastaShareRanking(rows: KabupatenRow[], minSekolah = 100): NameValue[] {
  return rows
    .filter((r) => r.total >= minSekolah)
    .map((r) => ({ name: r.name, value: +((r.swasta / r.total) * 100).toFixed(1) }))
    .sort((a, b) => b.value - a.value);
}

/** Nama pendek untuk label grafik: "KAB. BANJARNEGARA" -> "Kab. Banjarnegara". */
export function shortRegionName(name: string): string {
  return name.toLowerCase().replace(/(^|[\s.])([a-z])/g, (_, a, b) => a + b.toUpperCase());
}
