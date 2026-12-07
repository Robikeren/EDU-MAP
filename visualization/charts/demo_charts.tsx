// Halaman uji grafik dengan DATA ASLI. Setiap bagian diberi nomor pertanyaan analitik (Bab 2.2 dokumen).
// Cara pakai: render <DemoCharts /> sementara di App.tsx, lalu jalankan `npm run dev`.
import {
  BarChart, StackedBarChart, GroupedBarChart, DonutChart, TreemapChart, HeatmapChart,
} from "./index";
import { mockStatus, mockTreemap } from "./mock_data";
import { schoolAggregates, type SchoolAggregates } from "./school_aggregates";
import {
  provinceTotals, topProvinceLabels, topProvinceSeries, heatmapRows, heatmapMatrix,
  JENJANG_LABELS, topKabupaten, kabupatenSchoolCount, regions,
} from "./real_data";
import { compositionImbalance, swastaShareRanking, shortRegionName } from "./analysis_utils";

const provTerendah = [...provinceTotals].sort((a, b) => a.value - b.value).slice(0, 10);
const kabTertinggi = topKabupaten.map((k) => ({ name: shortRegionName(k.name), value: k.value }));
const kabTerendah = kabupatenSchoolCount.slice(-10).map((k) => ({ name: shortRegionName(k.name), value: k.total }));
const imbalance = compositionImbalance(regions.map((r) => ({ label: r.label, jenjang: r.jenjang }))).slice(0, 10);

const wrap = { display: "grid", gap: 32, padding: 24, maxWidth: 1100, margin: "0 auto" } as const;
const h = { margin: "16px 0 0", fontSize: 18, borderBottom: "1px solid #e5e7eb", paddingBottom: 6 } as const;
const note = { color: "#64748b", fontSize: 13, margin: 0 } as const;

function SekolahCharts({ agg }: { agg: SchoolAggregates }) {
  const swasta = swastaShareRanking(agg.kabupaten, 100).map((r) => ({ ...r, name: shortRegionName(r.name) }));
  const sepuluh = agg.kabupaten.slice(0, 10);
  const kabTop = agg.topKecamatan;
  return (
    <>
      <h3 style={h}>Pertanyaan 3: Negeri vs swasta</h3>
      <p style={note}>Per kabupaten/kota (data sekolah belum memuat nama provinsi, jadi belum bisa per provinsi).</p>
      <GroupedBarChart title="Negeri vs swasta di 10 kabupaten/kota dengan sekolah terbanyak"
        categories={sepuluh.map((k) => shortRegionName(k.name))}
        series={[{ name: "Negeri", data: sepuluh.map((k) => k.negeri) }, { name: "Swasta", data: sepuluh.map((k) => k.swasta) }]}
        height={400} />
      <BarChart title="10 kabupaten/kota dengan porsi sekolah swasta TERTINGGI (%)" data={swasta.slice(0, 10)}
        horizontal sort="desc" valueLabel="Porsi swasta (%)" color="#e76f51" height={380} />
      <BarChart title="10 kabupaten/kota dengan porsi sekolah swasta TERENDAH (%)" data={swasta.slice(-10)}
        horizontal sort="desc" valueLabel="Porsi swasta (%)" color="#3d5a80" height={380} />
      <p style={note}>Hanya kabupaten/kota dengan minimal 100 sekolah, agar persentase tidak menyesatkan.</p>
      <DonutChart title="Status seluruh sekolah" data={agg.status} centerLabel="Sekolah" />

      <h3 style={h}>Pertanyaan 4: Persebaran kabupaten dan kecamatan</h3>
      <BarChart title="10 kecamatan dengan sekolah terbanyak" data={kabTop} horizontal sort="desc"
        valueLabel="Jumlah sekolah" color="#2a9d8f" height={400} />

      <h3 style={h}>Pertanyaan 6: Bentuk dan jenis pendidikan</h3>
      <BarChart title="Distribusi bentuk pendidikan (jumlah sekolah)" data={agg.bentuk} horizontal sort="desc"
        valueLabel="Jumlah sekolah" height={460} />
      <BarChart title="Distribusi jenis pendidikan (jumlah sekolah)" data={agg.jenis} horizontal sort="desc"
        valueLabel="Jumlah sekolah" color="#8d6a9f" height={380} />
      <p style={note}>
        Sekolah dengan jenis tidak jelas ({(agg.unknown.jenis ?? 0).toLocaleString("id-ID")}) tidak digambar.
        Grafik ini hanya mewakili sekolah yang jenisnya tercatat.
      </p>
      <TreemapChart title="Komposisi sekolah: jenjang > bentuk" data={agg.treemapJenjangBentuk} />
      <GroupedBarChart title="Negeri vs swasta per bentuk pendidikan" categories={agg.statusByBentuk.categories}
        series={agg.statusByBentuk.series} height={400} />
    </>
  );
}

export default function DemoCharts() {
  const agg = schoolAggregates;
  return (
    <div style={wrap}>
      <h3 style={h}>Pertanyaan 1: Wilayah dengan jumlah terbanyak dan paling sedikit</h3>
      <BarChart title="10 provinsi dengan peserta didik TERBANYAK" data={provinceTotals} horizontal sort="desc"
        valueLabel="Peserta didik" height={420} onBarClick={(n) => console.log("klik:", n)} />
      <BarChart title="10 provinsi dengan peserta didik PALING SEDIKIT" data={provTerendah} horizontal sort="desc"
        valueLabel="Peserta didik" color="#8d6a9f" height={420} />
      <BarChart title="10 kabupaten/kota dengan sekolah TERBANYAK" data={kabTertinggi} horizontal sort="desc"
        valueLabel="Jumlah sekolah" color="#2a9d8f" height={420} />
      <BarChart title="10 kabupaten/kota dengan sekolah PALING SEDIKIT" data={kabTerendah} horizontal sort="desc"
        valueLabel="Jumlah sekolah" color="#6c8ebf" height={420} />

      <h3 style={h}>Pertanyaan 2: Komposisi jenjang</h3>
      <StackedBarChart title="Komposisi jenjang, 10 provinsi terbesar (peserta didik)"
        categories={topProvinceLabels} series={topProvinceSeries} />
      <StackedBarChart title="Komposisi jenjang (100%)" categories={topProvinceLabels}
        series={topProvinceSeries} percent horizontal height={420} />

      <h3 style={h}>Pertanyaan 5: Jenjang dominan per wilayah</h3>
      <HeatmapChart title="Jenjang × provinsi (porsi per provinsi)" xLabels={[...JENJANG_LABELS]}
        yLabels={heatmapRows} matrix={heatmapMatrix} percentOfRow />

      <h3 style={h}>Pertanyaan 7: Wilayah dengan komposisi jenjang tidak seimbang</h3>
      <BarChart title="10 provinsi yang komposisi jenjangnya paling berbeda dari rata-rata nasional"
        data={imbalance} horizontal sort="desc" valueLabel="Selisih komposisi (poin %)" color="#e9c46a" height={420} />
      <p style={note}>
        Ukuran: setengah jumlah selisih mutlak antara porsi tiap jenjang di provinsi dan porsi nasional.
        Nilai 0 berarti sama dengan pola nasional. Nilai tinggi menandakan komposisi jenjang yang condong ke jenjang tertentu.
        Ini menunjukkan perbedaan komposisi, bukan kualitas atau kecukupan pendidikan.
      </p>

      {agg ? (
        <SekolahCharts agg={agg} />
      ) : (
        <>
          <p style={{ color: "#b45309" }}>
            Bagian di bawah memakai ANGKA FIKTIF. Jalankan build_school_aggregates.py untuk memakai data asli.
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
