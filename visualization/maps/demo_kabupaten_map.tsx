
import { useEffect, useMemo, useState } from "react";
import type { FeatureCollection } from "geojson";

import KabupatenChoroplethMap from "./kabupaten_choropleth_map";
import { schoolAggregates } from "../charts/school_aggregates";
import { kabupatenKey } from "./geojson_utils";

export default function DemoKabupatenMap() {
  const [geo, setGeo] = useState<FeatureCollection | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    fetch("/geojson/kab_kota.geojson")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`File tidak ditemukan (HTTP ${response.status})`);
        }
        return response.json();
      })
      .then(setGeo)
      .catch((err) => setError(err.message));
  }, []);

  const matchInfo = useMemo(() => {
    if (!geo || !schoolAggregates) {
      return { matched: 0, unmatched: [] as string[] };
    }

    const dataKeys = new Set(
      schoolAggregates.kabupaten.map((row) => kabupatenKey(row.name))
    );

    const unmatched = geo.features
      .map((feature) => String(feature.properties?.name ?? ""))
      .filter((name) => !dataKeys.has(kabupatenKey(name)));

    return {
      matched: geo.features.length - unmatched.length,
      unmatched,
    };
  }, [geo]);

  if (error) {
    return <p style={{ color: "#b91c1c", padding: 24 }}>Gagal memuat GeoJSON: {error}</p>;
  }

  if (!geo) {
    return <p style={{ padding: 24 }}>Memuat peta kabupaten/kota...</p>;
  }

  if (!schoolAggregates) {
    return <p style={{ padding: 24 }}>Data agregasi sekolah tidak tersedia.</p>;
  }

  const selectedRow = schoolAggregates.kabupaten.find(
    (row) => kabupatenKey(row.name) ===
      kabupatenKey(
        String(geo.features.find(
          (feature) => String(feature.properties?.code) === selected
        )?.properties?.name ?? "")
      )
  );

  return (
    <div style={{ padding: 24, maxWidth: 1200, margin: "0 auto" }}>
      <h2 style={{ marginBottom: 8 }}>Peta Persebaran Sekolah Kabupaten/Kota</h2>

      <p style={{ marginBottom: 16, color: "#64748b" }}>
        Distribusi 555.460 satuan pendidikan berdasarkan wilayah kabupaten/kota.
      </p>

      <div style={{ marginBottom: 12, padding: 12, background: "#f1f5f9", borderRadius: 8 }}>
        <b>Kecocokan data:</b> {matchInfo.matched} dari {geo.features.length} wilayah
        {matchInfo.unmatched.length > 0 && (
          <div style={{ marginTop: 6, color: "#b91c1c" }}>
            Belum cocok: {matchInfo.unmatched.join(", ")}
          </div>
        )}
      </div>

      <KabupatenChoroplethMap
        geojson={geo}
        data={schoolAggregates.kabupaten}
        selectedFeatureId={selected}
        onRegionClick={(id, name) => {
          setSelected(id);
          console.log("Kabupaten/kota dipilih:", id, name);
        }}
      />

      {selectedRow && (
        <div style={{ marginTop: 16, padding: 16, border: "1px solid #e2e8f0", borderRadius: 8 }}>
          <h3>{selectedRow.name}</h3>
          <p>Total sekolah: <b>{selectedRow.total.toLocaleString("id-ID")}</b></p>
          <p>Negeri: {selectedRow.negeri.toLocaleString("id-ID")}</p>
          <p>Swasta: {selectedRow.swasta.toLocaleString("id-ID")}</p>
        </div>
      )}
    </div>
  );
}
