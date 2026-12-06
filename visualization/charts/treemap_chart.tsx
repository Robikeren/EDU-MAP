import { useMemo } from "react";
import type { EChartsOption } from "echarts";
import BaseChart from "./base_chart";
import type { TreemapNode, CommonChartProps } from "./chart_types";
import { FALLBACK_COLORS, baseTextStyle, formatNumber } from "./chart_theme";

interface TreemapChartProps extends CommonChartProps {
  data: TreemapNode[]; // hierarki, contoh: Jenjang > Bentuk > Jenis
  onNodeClick?: (name: string) => void;
}

/** Menampilkan komposisi hierarkis. Klik kotak untuk masuk ke tingkat di bawahnya (drill-down). */
export default function TreemapChart({
  data, title, height, loading, emptyText, className, onNodeClick,
}: TreemapChartProps) {
  const option = useMemo<EChartsOption>(
    () => ({
      textStyle: baseTextStyle,
      title: title ? { text: title, left: 0, textStyle: { fontSize: 14, fontWeight: 600 } } : undefined,
      color: FALLBACK_COLORS,
      tooltip: {
        formatter: (p: any) => `${p.treePathInfo.map((t: any) => t.name).filter(Boolean).join(" › ")}<br/><b>${formatNumber(p.value)}</b>`,
      },
      series: [
        {
          type: "treemap",
          top: title ? 36 : 8, left: 8, right: 8, bottom: 28,
          roam: false,
          nodeClick: "zoomToNode",
          breadcrumb: { show: true, bottom: 0 },
          label: { show: true, formatter: "{b}", fontSize: 12 },
          upperLabel: { show: true, height: 22, color: "#fff" },
          itemStyle: { borderColor: "#fff", borderWidth: 2, gapWidth: 2 },
          levels: [
            { itemStyle: { borderWidth: 0, gapWidth: 3 } },
            { colorSaturation: [0.35, 0.6], itemStyle: { gapWidth: 1, borderColorSaturation: 0.6 } },
          ],
          data,
        },
      ],
    }),
    [data, title]
  );

  return (
    <BaseChart
      option={option} height={height ?? 420} loading={loading} empty={data.length === 0}
      emptyText={emptyText} className={className}
      onElementClick={onNodeClick ? (p) => onNodeClick(p.name) : undefined}
    />
  );
}
