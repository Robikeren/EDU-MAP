// Halaman uji peta dengan DATA ASLI 38 provinsi (regions-clean.csv).
// Pastikan data/geojson/provinsi.geojson tersedia. Di Vite, letakkan salinannya di frontend/public/geojson/
// lalu muat dengan fetch seperti di bawah.
import { useEffect, useState } from "react";
import type { FeatureCollection } from "geojson";
import ChoroplethMap from "./choropleth_map";
import { regionRowsForMap } from "../charts/real_data";

export default function DemoMap() {
  const [geo, setGeo] = useState<FeatureCollection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    fetch("/geojson/provinsi.geojson")
      .then((r) => {
        if (!r.ok) throw new Error(`File tidak ditemukan (HTTP ${r.status})`);
        return r.json();
      })
      .then(setGeo)
      .catch((e) =>
        setError(
          "Gagal memuat GeoJSON: " + e.message +
          ". Pastikan file ada di public/geojson/provinsi.geojson (di dalam folder viz-test)."
        )
      );
  }, []);

  if (error) return <p style={{ color: "#b91c1c", padding: 24 }}>{error}</p>;
  if (!geo) return <p style={{ padding: 24 }}>Memuat peta…</p>;
  return (
    <div style={{ padding: 24, maxWidth: 1100, margin: "0 auto" }}>
      <ChoroplethMap
        geojson={geo}
        data={regionRowsForMap}
        valueLabel="Peserta didik"
        selectedFeatureId={selected}
        onRegionClick={(id, name) => { setSelected(id); console.log("dipilih:", id, name); }}
        onUnmatched={(u) => console.warn("Nama tidak cocok:", u.unmatchedRows)}
      />
    </div>
  );
}
