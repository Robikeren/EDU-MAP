import { useMemo } from "react";
import type { EChartsOption } from "echarts";
import BaseChart from "./base_chart";
import type { SeriesData, CommonChartProps } from "./chart_types";
import { STATUS_COLORS, FALLBACK_COLORS, baseTextStyle, formatNumber, formatCompact } from "./chart_theme";

interface GroupedBarChartProps extends CommonChartProps {
  categories: string[]; // contoh: jenjang atau wilayah
  series: SeriesData[]; // contoh: [{name:"Negeri",...},{name:"Swasta",...}]
  horizontal?: boolean;
}

/** Membandingkan beberapa kelompok berdampingan, misalnya negeri vs swasta per jenjang. */
export default function GroupedBarChart({
  categories, series, horizontal = false, title, height, loading, emptyText, className,
}: GroupedBarChartProps) {
  const option = useMemo<EChartsOption>(() => {
    const catAxis = { type: "category" as const, data: categories, axisLabel: { interval: 0, hideOverlap: true } };
    const valAxis = { type: "value" as const, axisLabel: { formatter: (v: number) => formatCompact(v) } };
    return {
      textStyle: baseTextStyle,
      title: title ? { text: title, left: 0, textStyle: { fontSize: 14, fontWeight: 600 } } : undefined,
      legend: { bottom: 0 },
      grid: { left: 8, right: 24, top: title ? 40 : 16, bottom: 40, containLabel: true },
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, valueFormatter: (v) => formatNumber(Number(v)) },
      xAxis: horizontal ? valAxis : catAxis,
      yAxis: horizontal ? catAxis : valAxis,
      series: series.map((s, idx) => ({
        name: s.name,
        type: "bar" as const,
        data: s.data,
        itemStyle: {
          color: s.color ?? STATUS_COLORS[s.name.toUpperCase()] ?? FALLBACK_COLORS[idx % FALLBACK_COLORS.length],
          borderRadius: horizontal ? [0, 3, 3, 0] : [3, 3, 0, 0],
        },
        barMaxWidth: 28,
      })),
    };
  }, [categories, series, horizontal, title]);

  return (
    <BaseChart
      option={option} height={height} loading={loading}
      empty={categories.length === 0 || series.length === 0}
      emptyText={emptyText} className={className}
    />
  );
}
