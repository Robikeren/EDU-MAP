import { useEffect, useRef } from "react";
import * as echarts from "echarts";
import type { EChartsOption } from "echarts";

interface BaseChartProps {
  option: EChartsOption;
  height?: number | string;
  loading?: boolean;
  empty?: boolean;
  emptyText?: string;
  className?: string;
  // dipanggil saat pengguna klik elemen grafik (batang, irisan, sel, dll.)
  onElementClick?: (params: { name: string; value: unknown; seriesName?: string }) => void;
}

/**
 * Pembungkus ECharts yang dipakai semua grafik.
 * Menangani: inisialisasi, resize otomatis, loading, dan empty state.
 */
export default function BaseChart({
  option,
  height = 360,
  loading = false,
  empty = false,
  emptyText = "Data tidak tersedia untuk filter ini.",
  className,
  onElementClick,
}: BaseChartProps) {
  const ref = useRef<HTMLDivElement>(null);
  const chartRef = useRef<echarts.ECharts | null>(null);
  const clickRef = useRef(onElementClick);
  clickRef.current = onElementClick;

  // buat instance sekali
  useEffect(() => {
    if (!ref.current) return;
    const chart = echarts.init(ref.current);
    chartRef.current = chart;
    chart.on("click", (p: any) =>
      clickRef.current?.({ name: p.name, value: p.value, seriesName: p.seriesName })
    );
    const observer = new ResizeObserver(() => chart.resize());
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      chart.dispose();
      chartRef.current = null;
    };
  }, []);

  // perbarui opsi saat data berubah
  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;
    if (loading) {
      chart.showLoading("default", { text: "Memuat data…", maskColor: "rgba(255,255,255,0.7)" });
    } else {
      chart.hideLoading();
    }
    chart.setOption(option, true);
  }, [option, loading]);

  return (
    <div className={className} style={{ position: "relative", width: "100%", height }}>
      <div ref={ref} style={{ width: "100%", height: "100%" }} />
      {empty && !loading && (
        <div
          style={{
            position: "absolute", inset: 0, display: "flex",
            alignItems: "center", justifyContent: "center",
            color: "#64748b", background: "rgba(255,255,255,0.85)", textAlign: "center", padding: 16,
          }}
        >
          {emptyText}
        </div>
      )}
    </div>
  );
}
