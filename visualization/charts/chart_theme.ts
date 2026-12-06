// Tema dan palet warna bersama untuk semua grafik EDU-MAP.
// Semua komponen grafik memakai file ini agar tampilan konsisten.

export const JENJANG_ORDER = [
  "TK Sederajat",
  "KB Sederajat",
  "TPA",
  "SPS",
  "SD Sederajat",
  "SMP Sederajat",
  "SMA Sederajat",
  "SMK Sederajat",
  "SLB",
] as const;

// Satu warna tetap per jenjang, supaya warna jenjang sama di semua grafik.
export const JENJANG_COLORS: Record<string, string> = {
  "TK Sederajat": "#2a9d8f",
  "KB Sederajat": "#7ac7b8",
  TPA: "#b8d8a0",
  SPS: "#e9c46a",
  "SD Sederajat": "#f4a261",
  "SMP Sederajat": "#e76f51",
  "SMA Sederajat": "#3d5a80",
  "SMK Sederajat": "#6c8ebf",
  SLB: "#8d6a9f",
};

// Warna status sekolah.
export const STATUS_COLORS: Record<string, string> = {
  NEGERI: "#3d5a80",
  SWASTA: "#e76f51",
};

export const FALLBACK_COLORS = [
  "#3d5a80", "#2a9d8f", "#e76f51", "#e9c46a", "#8d6a9f",
  "#6c8ebf", "#f4a261", "#7ac7b8", "#b8d8a0", "#a05a5a",
];

// Skala warna berurutan (terang ke gelap) untuk heatmap dan peta.
export const SEQUENTIAL_SCALE = ["#eef6f4", "#b9ded6", "#6fbdb0", "#2a9d8f", "#1b6b73", "#123f4f"];

export const FONT_FAMILY = "Inter, 'Segoe UI', system-ui, sans-serif";

export const formatNumber = (n: number): string =>
  new Intl.NumberFormat("id-ID").format(n);

export const formatCompact = (n: number): string =>
  new Intl.NumberFormat("id-ID", { notation: "compact", maximumFractionDigits: 1 }).format(n);

export const baseTextStyle = {
  fontFamily: FONT_FAMILY,
  color: "#334155",
};
