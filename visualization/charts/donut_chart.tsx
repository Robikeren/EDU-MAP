import { useMemo } from "react";
import type { EChartsOption } from "echarts";
import BaseChart from "./base_chart";
import type { NameValue, CommonChartProps } from "./chart_types";
import { STATUS_COLORS, JENJANG_COLORS, FALLBACK_COLORS, baseTextStyle, formatNumber } from "./chart_theme";

interface DonutChartProps extends CommonChartProps {
  data: NameValue[];
  centerLabel?: string; // teks kecil di tengah, contoh: "Total"
  onSliceClick?: (name: string) => void;
}

/** Menampilkan proporsi kategori, misalnya negeri vs swasta. Gunakan untuk kategori sedikit (maks. ±6). */
export default function DonutChart({
  data, centerLabel = "Total", title, height, loading, emptyText, className, onSliceClick,
}: DonutChartProps) {
  const option = useMemo<EChartsOption>(() => {
    const total = data.reduce((s, d) => s + d.value, 0);
    return {
      textStyle: baseTextStyle,
      title: [
        ...(title ? [{ text: title, left: 0, textStyle: { fontSize: 14, fontWeight: 600 } }] : []),
        {
          text: formatNumber(total),
          subtext: centerLabel,
          left: "center",
          top: "42%",
          textAlign: "center" as const,
          textStyle: { fontSize: 20, fontWeight: 700 },
          subtextStyle: { fontSize: 12, color: "#64748b" },
        },
      ],
      tooltip: {
        trigger: "item",
        formatter: (p: any) => `${p.name}<br/><b>${formatNumber(p.value)}</b> (${p.percent}%)`,
      },
      legend: { bottom: 0 },
      series: [
        {
          type: "pie",
          radius: ["52%", "76%"],
          center: ["50%", "48%"],
          avoidLabelOverlap: true,
          label: { show: false },
          itemStyle: { borderColor: "#fff", borderWidth: 2 },
          emphasis: { scale: true, scaleSize: 6 },
          data: data.map((d, i) => ({
            ...d,
            itemStyle: {
              color:
                STATUS_COLORS[d.name.toUpperCase()] ??
                JENJANG_COLORS[d.name] ??
                FALLBACK_COLORS[i % FALLBACK_COLORS.length],
            },
          })),
        },
      ],
    };
  }, [data, centerLabel, title]);

  return (
    <BaseChart
      option={option} height={height ?? 320} loading={loading}
      empty={data.length === 0 || data.every((d) => d.value === 0)}
      emptyText={emptyText} className={className}
      onElementClick={onSliceClick ? (p) => onSliceClick(p.name) : undefined}
    />
  );
}
