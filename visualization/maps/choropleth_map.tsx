import { useMemo } from "react";
import { MapContainer, GeoJSON, TileLayer } from "react-leaflet";
import type { Layer, PathOptions } from "leaflet";
import type { FeatureCollection, Feature } from "geojson";
import "leaflet/dist/leaflet.css";
import type { RegionValue } from "./geojson_utils";
import {
  joinDataToGeoJSON, computeBreaks, colorForValue,
  INDONESIA_BOUNDS, escapeHtml,
} from "./geojson_utils";
import { SEQUENTIAL_SCALE, formatNumber, FONT_FAMILY } from "../charts/chart_theme";

interface ChoroplethMapProps {
  geojson: FeatureCollection; // isi data/geojson/provinsi.geojson
  data: RegionValue[]; // nilai per wilayah dari API
  valueLabel?: string; // contoh: "Total satuan pendidikan"
  selectedFeatureId?: string | null; // wilayah yang sedang dipilih (disorot)
  height?: number | string;
  showBasemap?: boolean; // true = tampilkan peta dasar OpenStreetMap (butuh internet)
  /** dipanggil saat wilayah diklik; featureId = kolom "id" di GeoJSON */
  onRegionClick?: (featureId: string, regionName: string) => void;
  /** dipanggil sekali bila ada nama data/GeoJSON yang tidak cocok, agar bisa ditampilkan sebagai peringatan */
  onUnmatched?: (info: { unmatchedRows: string[]; unmatchedFeatures: string[] }) => void;
}

/** Peta choropleth: wilayah diwarnai menurut nilai, dengan tooltip, sorotan, dan klik wilayah. */
export default function ChoroplethMap({
  geojson, data, valueLabel = "Jumlah", selectedFeatureId = null, height = 520,
  showBasemap = false, onRegionClick, onUnmatched,
}: ChoroplethMapProps) {
  const { byFeatureId, unmatchedRows, unmatchedFeatures } = useMemo(
    () => joinDataToGeoJSON(geojson.features as any, data),
    [geojson, data]
  );
  const breaks = useMemo(() => computeBreaks(data.map((d) => d.value)), [data]);

  // laporkan ketidakcocokan (hanya jika ada data yang gagal dipasangkan)
  useMemo(() => {
    if (onUnmatched && (unmatchedRows.length > 0)) onUnmatched({ unmatchedRows, unmatchedFeatures });
  }, [unmatchedRows, unmatchedFeatures, onUnmatched]);

  const styleFor = (feature?: Feature): PathOptions => {
    const id = String(feature?.properties?.id);
    const selected = id === selectedFeatureId;
    return {
      fillColor: colorForValue(byFeatureId.get(id)?.value, breaks),
      fillOpacity: 0.9,
      color: selected ? "#111827" : "#ffffff",
      weight: selected ? 2.5 : 0.8,
    };
  };

  const onEachFeature = (feature: Feature, layer: Layer) => {
    const id = String(feature.properties?.id);
    const geoName = String(feature.properties?.PROVINSI ?? "");
    const row = byFeatureId.get(id);

    const rincian = row?.details
      ? "<hr style='margin:4px 0;border:0;border-top:1px solid #e5e7eb'/>" +
        Object.entries(row.details)
          .map(([k, v]) => `<div style='display:flex;justify-content:space-between;gap:12px'><span>${escapeHtml(k)}</span><b>${formatNumber(v)}</b></div>`)
          .join("")
      : "";

    (layer as any).bindTooltip(
      `<div style="font-family:${FONT_FAMILY};min-width:150px">
         <div style="font-weight:700;margin-bottom:2px">${escapeHtml(geoName)}</div>
         ${row
           ? `<div>${escapeHtml(valueLabel)}: <b>${formatNumber(row.value)}</b></div>${rincian}`
           : `<div style="color:#6b7280">Tidak ada data</div>`}
       </div>`,
      { sticky: true }
    );

    layer.on({
      mouseover: (e: any) => e.target.setStyle({ weight: 2.5, color: "#123f4f" }),
      mouseout: (e: any) => e.target.setStyle(styleFor(feature)),
      click: () => onRegionClick?.(id, geoName),
    });
  };

  // key memaksa gambar ulang saat data atau pilihan berubah
  const layerKey = useMemo(
    () => `${selectedFeatureId}|${data.map((d) => d.value).join(",")}`,
    [data, selectedFeatureId]
  );

  return (
    <div style={{ position: "relative", width: "100%", height }}>
      <MapContainer
        bounds={INDONESIA_BOUNDS}
        maxBounds={[[-16, 90], [10, 146]]}
        minZoom={4}
        maxZoom={9}
        zoomSnap={0.25}
        scrollWheelZoom
        style={{ width: "100%", height: "100%", background: "#f1f5f9", borderRadius: 8 }}
      >
        {showBasemap && (
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            opacity={0.35}
          />
        )}
        <GeoJSON key={layerKey} data={geojson} style={styleFor as any} onEachFeature={onEachFeature} />
      </MapContainer>

      <Legend breaks={breaks} label={valueLabel} />
    </div>
  );
}

function Legend({ breaks, label }: { breaks: number[]; label: string }) {
  if (breaks.length === 0) return null;
  const edges = [0, ...breaks];
  return (
    <div
      style={{
        position: "absolute", right: 12, bottom: 12, zIndex: 1000, background: "rgba(255,255,255,0.95)",
        padding: "8px 10px", borderRadius: 6, fontFamily: FONT_FAMILY, fontSize: 12,
        boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
      }}
    >
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      {SEQUENTIAL_SCALE.map((c, i) => (
        <div key={c} style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 14, height: 14, background: c, display: "inline-block", borderRadius: 2 }} />
          <span>
            {formatNumber(edges[i])}
            {i < breaks.length ? ` – ${formatNumber(breaks[i])}` : "+"}
          </span>
        </div>
      ))}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
        <span style={{ width: 14, height: 14, background: "#e5e7eb", display: "inline-block", borderRadius: 2 }} />
        <span>Tidak ada data</span>
      </div>
    </div>
  );
}
