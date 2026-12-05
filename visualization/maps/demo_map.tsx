// Halaman uji peta dengan data contoh (5 provinsi dari Dataset 1).
// Pastikan data/geojson/provinsi.geojson tersedia. Di Vite, letakkan salinannya di frontend/public/geojson/
// lalu muat dengan fetch seperti di bawah.
import { useEffect, useState } from "react";
import type { FeatureCollection } from "geojson";
import ChoroplethMap from "./choropleth_map";
import type { RegionValue } from "./geojson_utils";

// Nama sengaja ditulis persis seperti di dataset, untuk menguji pencocokan nama.
const mockRows: RegionValue[] = [
  { name: "PROV. D.K.I. JAKARTA", value: 1890610, details: { SD: 850365, SMP: 436880, SMA: 232785 } },
  { name: "PROV. JAWA BARAT", value: 11746558, details: { SD: 5361962, SMP: 2582937, SMA: 1365058 } },
  { name: "PROV. JAWA TENGAH", value: 7830120, details: { SD: 3334787, SMP: 1694767, SMA: 790093 } },
  { name: "PROV. D.I. YOGYAKARTA", value: 785748, details: { SD: 296369, SMP: 164717, SMA: 92086 } },
  { name: "PROV. JAWA TIMUR", value: 8794599, details: { SD: 3550279, SMP: 1886558, SMA: 1039354 } },
];

export default function DemoMap() {
  const [geo, setGeo] = useState<FeatureCollection | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    fetch("/geojson/provinsi.geojson").then((r) => r.json()).then(setGeo);
  }, []);

  if (!geo) return <p>Memuat peta…</p>;
  return (
    <div style={{ padding: 24, maxWidth: 1100, margin: "0 auto" }}>
      <ChoroplethMap
        geojson={geo}
        data={mockRows}
        valueLabel="Total (contoh)"
        selectedFeatureId={selected}
        onRegionClick={(id, name) => { setSelected(id); console.log("dipilih:", id, name); }}
        onUnmatched={(u) => console.warn("Nama tidak cocok:", u.unmatchedRows)}
      />
    </div>
  );
}
