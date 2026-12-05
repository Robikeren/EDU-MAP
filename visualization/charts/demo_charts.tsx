// Halaman uji grafik dengan DATA ASLI (regions-clean.csv dan regional-aggregation.csv).
// Cara pakai: render <DemoCharts /> sementara di App.tsx, lalu jalankan `npm run dev`.
import {
  BarChart, StackedBarChart, GroupedBarChart, DonutChart, TreemapChart, HeatmapChart,
} from "./index";
import { mockStatus, mockTreemap } from "./mock_data";
import { schoolAggregates as agg } from "./school_aggregates";
import {
  provinceTotals, topProvinceLabels, topProvinceSeries, heatmapRows, heatmapMatrix,
  JENJANG_LABELS, topKabupaten,
} from "./real_data";

export default function DemoCharts() {
  return (
    <div style={{ display: "grid", gap: 32, padding: 24, maxWidth: 1100, margin: "0 auto" }}>
      <BarChart title="10 provinsi dengan peserta didik terbanyak" data={provinceTotals} horizontal sort="desc"
        valueLabel="Peserta didik" height={420} onBarClick={(n) => console.log("klik:", n)} />
      <BarChart title="10 kabupaten/kota dengan sekolah terbanyak" data={topKabupaten} horizontal sort="desc"
        valueLabel="Jumlah sekolah" color="#2a9d8f" height={420} />
      <StackedBarChart title="Komposisi jenjang, 10 provinsi terbesar (peserta didik)"
        categories={topProvinceLabels} series={topProvinceSeries} />
      <StackedBarChart title="Komposisi jenjang (100%)" categories={topProvinceLabels}
        series={topProvinceSeries} percent horizontal height={420} />
      <HeatmapChart title="Jenjang × provinsi (porsi per provinsi)" xLabels={[...JENJANG_LABELS]}
        yLabels={heatmapRows} matrix={heatmapMatrix} percentOfRow />
      {agg ? (
        <>
          <GroupedBarChart title="Negeri vs Swasta per bentuk pendidikan (jumlah sekolah)"
            categories={agg.statusByBentuk.categories} series={agg.statusByBentuk.series} height={400} />
          <GroupedBarChart title="Negeri vs Swasta per jenjang (jumlah sekolah)"
            categories={agg.statusByJenjang.categories} series={agg.statusByJenjang.series} />
          <DonutChart title="Status sekolah" data={agg.status} centerLabel="Sekolah" />
          <TreemapChart title="Komposisi sekolah: jenjang > bentuk" data={agg.treemapJenjangBentuk} />
        </>
      ) : (
        <>
          <p style={{ color: "#b45309" }}>
            Tiga grafik di bawah memakai ANGKA FIKTIF. Jalankan build_school_aggregates.py untuk memakai data asli.
          </p>
          <GroupedBarChart title="Negeri vs Swasta (FIKTIF)" categories={["SD", "SMP", "SMA"]}
            series={[{ name: "Negeri", data: [60, 55, 40] }, { name: "Swasta", data: [40, 45, 60] }]} />
          <DonutChart title="Status sekolah (FIKTIF)" data={mockStatus} />
          <TreemapChart title="Komposisi hierarkis (FIKTIF)" data={mockTreemap} />
        </>
      )}
    </div>
  );
}
