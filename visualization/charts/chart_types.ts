// Tipe data yang diterima komponen grafik.
// Komponen TIDAK memanggil API sendiri. Data dikirim lewat props oleh halaman (Anggota 3).

export interface NameValue {
  name: string;
  value: number;
}

export interface SeriesData {
  name: string; // contoh: "SD Sederajat"
  data: number[]; // sejajar dengan array categories
  color?: string;
}

export interface TreemapNode {
  name: string;
  value?: number;
  children?: TreemapNode[];
}

export interface CommonChartProps {
  title?: string;
  height?: number | string;
  loading?: boolean;
  emptyText?: string;
  className?: string;
}
