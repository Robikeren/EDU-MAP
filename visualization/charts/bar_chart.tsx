import { useMemo } from "react";
import type { EChartsOption } from "echarts";
import BaseChart from "./base_chart";
import type { NameValue, CommonChartProps } from "./chart_types";
import { FALLBACK_COLORS, baseTextStyle, formatNumber, formatCompact } from "./chart_theme";

interface BarChartProps extends CommonChartProps {
  data: NameValue[];
  horizontal?: boolean; // true = batang mendatar (cocok untuk ranking wilayah)
  sort?: "desc" | "asc" | "none";
  valueLabel?: string; // contoh: "Jumlah satuan pendidikan"
  color?: string;
  onBarClick?: (name: string) => void;
}

/** Membandingkan jumlah satuan pendidikan antarwilayah atau antarjenjang. */
export default function BarChart({
  data, horizontal = false, sort = "none", valueLabel = "Jumlah",
  color = FALLBACK_COLORS[0], title, height, loading, emptyText, className, onBarClick,
}: BarChartProps) {
  const option = useMemo<EChartsOption>(() => {
    const rows = [...data];
    if (sort === "desc") rows.sort((a, b) => b.value - a.value);
    if (sort === "asc") rows.sort((a, b) => a.value - b.value);
    // pada batang mendatar, ECharts menggambar dari bawah, jadi dibalik agar terbesar di atas
    const shown = horizontal && sort !== "none" ? [...rows].reverse() : rows;
    const names = shown.map((d) => d.name);
    const values = shown.map((d) => d.value);

    const category = { type: "category" as const, data: names, axisLabel: { interval: 0, hideOverlap: true } };
    const value = { type: "value" as const, axisLabel: { formatter: (v: number) => formatCompact(v) } };

    return {
      textStyle: baseTextStyle,
      title: title ? { text: title, left: 0, textStyle: { fontSize: 14, fontWeight: 600 } } : undefined,
      grid: { left: 8, right: 24, top: title ? 40 : 16, bottom: 8, containLabel: true },
      tooltip: {
        trigger: "axis",
        axisPointer: { type: "shadow" },
        valueFormatter: (v) => `${formatNumber(Number(v))}`,
      },
      xAxis: horizontal ? value : category,
      yAxis: horizontal ? category : value,
      series: [
        {
          name: valueLabel,
          type: "bar",
          data: values,
          itemStyle: { color, borderRadius: horizontal ? [0, 3, 3, 0] : [3, 3, 0, 0] },
          emphasis: { itemStyle: { opacity: 0.85 } },
          barMaxWidth: 36,
        },
      ],
    };
  }, [data, horizontal, sort, valueLabel, color, title]);

  return (
    <BaseChart
      option={option} height={height} loading={loading} empty={data.length === 0}
      emptyText={emptyText} className={className}
      onElementClick={onBarClick ? (p) => onBarClick(p.name) : undefined}
    />
  );
}
