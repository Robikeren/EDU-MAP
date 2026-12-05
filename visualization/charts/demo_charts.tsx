// Halaman uji untuk mencoba semua grafik dengan data contoh.
// Cara pakai: import dan render <DemoCharts /> sementara di App.tsx, lalu jalankan `npm run dev`.
import {
  BarChart, StackedBarChart, GroupedBarChart, DonutChart, TreemapChart, HeatmapChart,
} from "./index";
import {
  mockProvinces, mockMatrix, mockSeriesByJenjang, mockProvinceTotals, mockStatus, mockTreemap,
} from "./mock_data";
import { JENJANG_ORDER } from "./chart_theme";

export default function DemoCharts() {
  return (
    <div style={{ display: "grid", gap: 32, padding: 24, maxWidth: 1100, margin: "0 auto" }}>
      <BarChart title="Total per provinsi (contoh)" data={mockProvinceTotals} horizontal sort="desc"
        valueLabel="Total" onBarClick={(n) => console.log("klik:", n)} />
      <StackedBarChart title="Komposisi jenjang per provinsi" categories={mockProvinces}
        series={mockSeriesByJenjang} />
      <StackedBarChart title="Komposisi jenjang (100%)" categories={mockProvinces}
        series={mockSeriesByJenjang} percent horizontal />
      <GroupedBarChart title="Negeri vs Swasta (fiktif)" categories={["SD", "SMP", "SMA"]}
        series={[{ name: "Negeri", data: [60, 55, 40] }, { name: "Swasta", data: [40, 45, 60] }]} />
      <DonutChart title="Status sekolah (fiktif)" data={mockStatus} />
      <TreemapChart title="Komposisi hierarkis (fiktif)" data={mockTreemap} />
      <HeatmapChart title="Jenjang × provinsi (porsi per baris)" xLabels={[...JENJANG_ORDER]}
        yLabels={mockProvinces} matrix={mockMatrix} percentOfRow />
    </div>
  );
}
