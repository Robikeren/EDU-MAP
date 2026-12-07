import { useMemo } from "react";
import type { EChartsOption } from "echarts";
import BaseChart from "./base_chart";
import type { CommonChartProps } from "./chart_types";
import { SEQUENTIAL_SCALE, baseTextStyle, formatNumber } from "./chart_theme";

interface HeatmapChartProps extends CommonChartProps {
  xLabels: string[]; // contoh: jenjang (kolom)
  yLabels: string[]; // contoh: wilayah (baris)
  matrix: number[][]; // matrix[barisY][kolomX]
  percentOfRow?: boolean; // true = warna menurut persentase terhadap total baris
  onCellClick?: (x: string, y: string) => void;
}

/** Heatmap jenjang x wilayah. Cocok untuk melihat wilayah dengan komposisi jenjang tidak seimbang. */
export default function HeatmapChart({
  xLabels, yLabels, matrix, percentOfRow = false, title,
  height, loading, emptyText, className, onCellClick,
}: HeatmapChartProps) {
  const option = useMemo<EChartsOption>(() => {
    const rowTotals = matrix.map((r) => r.reduce((s, v) => s + v, 0));
    const cells: [number, number, number, number][] = [];
    let max = 0;
    matrix.forEach((row, y) =>
      row.forEach((v, x) => {
        const shown = percentOfRow ? (rowTotals[y] ? (v / rowTotals[y]) * 100 : 0) : v;
        max = Math.max(max, shown);
        cells.push([x, y, +shown.toFixed(2), v]);
      })
    );

    return {
      textStyle: baseTextStyle,
      title: title ? { text: title, left: 0, textStyle: { fontSize: 14, fontWeight: 600 } } : undefined,
      grid: { left: 8, right: 24, top: title ? 44 : 16, bottom: 56, containLabel: true },
      tooltip: {
        position: "top",
        formatter: (p: any) => {
          const [x, y, shown, raw] = p.value;
          const pct = percentOfRow ? `<br/>Porsi: <b>${shown}%</b>` : "";
          return `${yLabels[y]} — ${xLabels[x]}<br/>Jumlah: <b>${formatNumber(raw)}</b>${pct}`;
        },
      },
      xAxis: { type: "category", data: xLabels, splitArea: { show: true }, axisLabel: { interval: 0, hideOverlap: true } },
      yAxis: { type: "category", data: yLabels, splitArea: { show: true }, inverse: true },
      visualMap: {
        min: 0, max: max || 1, calculable: true, orient: "horizontal", left: "center", bottom: 0,
        inRange: { color: SEQUENTIAL_SCALE },
        formatter: (v: any) => (percentOfRow ? `${Math.round(v)}%` : formatNumber(Math.round(v))),
      },
      series: [
        {
          type: "heatmap",
          data: cells,
          label: { show: false },
          itemStyle: { borderColor: "#fff", borderWidth: 1 },
          emphasis: { itemStyle: { borderColor: "#123f4f", borderWidth: 2 } },
        },
      ],
    };
  }, [xLabels, yLabels, matrix, percentOfRow, title]);

  return (
    <BaseChart
      option={option} height={height ?? Math.max(300, yLabels.length * 34 + 110)}
      loading={loading} empty={matrix.length === 0} emptyText={emptyText} className={className}
      onElementClick={
        onCellClick
          ? (p) => {
              const v = p.value as number[];
              onCellClick(xLabels[v[0]], yLabels[v[1]]);
            }
          : undefined
      }
    />
  );
}
