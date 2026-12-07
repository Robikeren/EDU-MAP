import { useMemo } from "react";
import type { EChartsOption } from "echarts";
import BaseChart from "./base_chart";
import type { SeriesData, CommonChartProps } from "./chart_types";
import { JENJANG_COLORS, FALLBACK_COLORS, baseTextStyle, formatNumber, formatCompact } from "./chart_theme";

interface StackedBarChartProps extends CommonChartProps {
  categories: string[]; // sumbu kategori, contoh: nama provinsi
  series: SeriesData[]; // contoh: satu series per jenjang
  horizontal?: boolean;
  percent?: boolean; // true = tiap batang dinormalkan jadi 100% (membandingkan komposisi)
  onSegmentClick?: (category: string, seriesName: string) => void;
}

/** Membandingkan komposisi jenjang antarwilayah. */
export default function StackedBarChart({
  categories, series, horizontal = false, percent = false, title,
  height, loading, emptyText, className, onSegmentClick,
}: StackedBarChartProps) {
  const option = useMemo<EChartsOption>(() => {
    const totals = categories.map((_, i) => series.reduce((s, x) => s + (x.data[i] ?? 0), 0));
    const catAxis = { type: "category" as const, data: categories, axisLabel: { interval: 0, hideOverlap: true } };
    const valAxis = {
      type: "value" as const,
      max: percent ? 100 : undefined,
      axisLabel: { formatter: (v: number) => (percent ? `${v}%` : formatCompact(v)) },
    };

    return {
      textStyle: baseTextStyle,
      title: title ? { text: title, left: 0, textStyle: { fontSize: 14, fontWeight: 600 } } : undefined,
      color: FALLBACK_COLORS,
      legend: { type: "scroll", bottom: 0 },
      grid: { left: 8, right: 24, top: title ? 40 : 16, bottom: 40, containLabel: true },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        valueFormatter: (v) => formatNumber(Number(v)),
      },
      xAxis: horizontal ? valAxis : catAxis,
      yAxis: horizontal ? catAxis : valAxis,
      series: series.map((s, idx) => ({
        name: s.name,
        type: "bar" as const,
        stack: "total",
        // mode persen: simpan nilai asli di tooltip lewat data objek
        data: s.data.map((v, i) => ({
          value: percent ? (totals[i] ? +((v / totals[i]) * 100).toFixed(2) : 0) : v,
          raw: v,
        })),
        itemStyle: { color: s.color ?? JENJANG_COLORS[s.name] ?? FALLBACK_COLORS[idx % FALLBACK_COLORS.length] },
        emphasis: { focus: "series" as const },
        barMaxWidth: 40,
      })),
    };
  }, [categories, series, horizontal, percent, title]);

  return (
    <BaseChart
      option={option} height={height} loading={loading}
      empty={categories.length === 0 || series.length === 0}
      emptyText={emptyText} className={className}
      onElementClick={onSegmentClick ? (p) => onSegmentClick(p.name, p.seriesName ?? "") : undefined}
    />
  );
}
