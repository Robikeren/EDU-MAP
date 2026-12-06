// DATA CONTOH untuk mencoba grafik sebelum API backend siap.
// Angka jenjang diambil dari 5 baris contoh Dataset 1 (rekapitulasi wilayah).
// Data status Negeri/Swasta dan hierarki treemap di bawah adalah ANGKA FIKTIF, hanya untuk uji tampilan.

import { JENJANG_ORDER } from "./chart_theme";
import type { TreemapNode } from "./chart_types";

export const mockProvinces = [
  "DKI Jakarta", "Jawa Barat", "Jawa Tengah", "DI Yogyakarta", "Jawa Timur",
];

// urutan kolom = JENJANG_ORDER (TK, KB, TPA, SPS, SD, SMP, SMA, SMK, SLB)
export const mockMatrix: number[][] = [
  [106518, 15201, 1181, 49089, 850365, 436880, 232785, 192224, 6367],
  [693112, 485323, 3272, 213920, 5361962, 2582937, 1365058, 1010808, 30166],
  [807674, 272315, 13261, 68347, 3334787, 1694767, 790093, 827571, 21305],
  [88555, 29590, 5325, 15190, 296369, 164717, 92086, 89005, 4911],
  [1074250, 330038, 6846, 104449, 3550279, 1886558, 1039354, 779663, 23162],
];

export const mockTotals = [1890610, 11746558, 7830120, 785748, 8794599];

// satu series per jenjang (untuk stacked bar)
export const mockSeriesByJenjang = JENJANG_ORDER.map((name, col) => ({
  name,
  data: mockMatrix.map((row) => row[col]),
}));

export const mockProvinceTotals = mockProvinces.map((name, i) => ({ name, value: mockTotals[i] }));

// FIKTIF
export const mockStatus = [
  { name: "Negeri", value: 60 },
  { name: "Swasta", value: 40 },
];

// FIKTIF
export const mockTreemap: TreemapNode[] = [
  { name: "Pendidikan Dasar", children: [{ name: "SD", value: 50 }, { name: "MI", value: 20 }, { name: "SMP", value: 30 }] },
  { name: "Pendidikan Menengah", children: [{ name: "SMA", value: 25 }, { name: "SMK", value: 22 }, { name: "MA", value: 10 }] },
  { name: "PAUD", children: [{ name: "TK", value: 40 }, { name: "KB", value: 18 }, { name: "RA", value: 12 }] },
];
