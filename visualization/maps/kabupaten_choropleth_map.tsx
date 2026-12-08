
import { useMemo } from "react";
import { MapContainer, GeoJSON } from "react-leaflet";
import type { Layer, PathOptions, LeafletMouseEvent } from "leaflet";
import type { FeatureCollection, Feature } from "geojson";
import "leaflet/dist/leaflet.css";

import type { KabupatenRow } from "../charts/school_aggregates";
import { kabupatenKey, escapeHtml } from "./geojson_utils";
import {
  SEQUENTIAL_SCALE,
  formatNumber,
  FONT_FAMILY,
} from "../charts/chart_theme";

interface KabupatenChoroplethMapProps {
  geojson: FeatureCollection;
  data: KabupatenRow[];
  selectedFeatureId?: string | null;
  height?: number | string;
  onRegionClick?: (featureId: string, regionName: string) => void;
}

export default function KabupatenChoroplethMap({
  geojson,
  data,
  selectedFeatureId = null,
  height = 600,
  onRegionClick,
}: KabupatenChoroplethMapProps) {
  const dataByName = useMemo(() => {
    const map = new Map<string, KabupatenRow>();

    data.forEach((row) => {
      map.set(kabupatenKey(row.name), row);
    });

    return map;
  }, [data]);

  const matchedValues = useMemo(() => {
    return geojson.features
      .map((feature) => {
        const name = String(feature.properties?.name ?? "");
        return dataByName.get(kabupatenKey(name))?.total;
      })
      .filter((value): value is number => value !== undefined);
  }, [geojson, dataByName]);

  const breaks = useMemo(() => {
    const sorted = [...matchedValues].sort((a, b) => a - b);

    if (sorted.length === 0) return [];

    return Array.from(
      { length: SEQUENTIAL_SCALE.length - 1 },
      (_, index) => {
        const position = Math.min(
          sorted.length - 1,
          Math.floor(
            ((index + 1) / SEQUENTIAL_SCALE.length) * sorted.length
          )
        );

        return sorted[position];
      }
    );
  }, [matchedValues]);

  const styleFor = (feature?: Feature): PathOptions => {
    const name = String(feature?.properties?.name ?? "");
    const row = dataByName.get(kabupatenKey(name));
    const code = String(feature?.properties?.code ?? "");
    const selected = code === selectedFeatureId;

    let colorIndex = 0;

    while (
      colorIndex < breaks.length &&
      row &&
      row.total >= breaks[colorIndex]
    ) {
      colorIndex++;
    }

    return {
      fillColor: row
        ? SEQUENTIAL_SCALE[
            Math.min(colorIndex, SEQUENTIAL_SCALE.length - 1)
          ]
        : "#e5e7eb",
      fillOpacity: 0.85,
      color: selected ? "#111827" : "#ffffff",
      weight: selected ? 2.5 : 0.5,
    };
  };

  const onEachFeature = (feature: Feature, layer: Layer) => {
    const name = String(
      feature.properties?.name ?? "Wilayah tidak diketahui"
    );

    const code = String(feature.properties?.code ?? "");
    const row = dataByName.get(kabupatenKey(name));

    const tooltip = row
      ? `<div style="font-family:${FONT_FAMILY};min-width:170px">
          <b>${escapeHtml(name)}</b>
          <hr style="margin:5px 0;border:0;border-top:1px solid #e5e7eb"/>
          <div>Jumlah sekolah: <b>${formatNumber(row.total)}</b></div>
          <div>Negeri: ${formatNumber(row.negeri)}</div>
          <div>Swasta: ${formatNumber(row.swasta)}</div>
        </div>`
      : `<div style="font-family:${FONT_FAMILY}">
          <b>${escapeHtml(name)}</b><br/>
          <span style="color:#6b7280">Tidak ada data</span>
        </div>`;

    layer.bindTooltip(tooltip, { sticky: true });

    layer.on({
      mouseover: (event: LeafletMouseEvent) => {
        const target = event.target;

        if ("setStyle" in target && typeof target.setStyle === "function") {
          target.setStyle({
            weight: 2,
            color: "#123f4f",
            fillOpacity: 1,
          });
        }
      },

      mouseout: (event: LeafletMouseEvent) => {
        const target = event.target;

        if ("setStyle" in target && typeof target.setStyle === "function") {
          target.setStyle(styleFor(feature));
        }
      },

      click: () => {
        onRegionClick?.(code, name);
      },
    });
  };

  const layerKey = `${selectedFeatureId}|${data.length}|${matchedValues.length}`;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height,
        minHeight: 400,
      }}
    >
      <MapContainer
        center={[-2.5, 118]}
        zoom={4}
        minZoom={3}
        maxZoom={12}
        scrollWheelZoom
        style={{
          width: "100%",
          height: "100%",
          background: "#f1f5f9",
          borderRadius: 8,
        }}
      >
        <GeoJSON
          key={layerKey}
          data={geojson}
          style={styleFor}
          onEachFeature={onEachFeature}
        />
      </MapContainer>

      <div
        style={{
          position: "absolute",
          right: 12,
          bottom: 12,
          zIndex: 1000,
          background: "rgba(255,255,255,0.95)",
          padding: "8px 10px",
          borderRadius: 6,
          fontFamily: FONT_FAMILY,
          fontSize: 12,
          boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
        }}
      >
        <b>Jumlah sekolah</b>

        {SEQUENTIAL_SCALE.map((color, index) => (
          <div
            key={color}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              style={{
                width: 14,
                height: 14,
                background: color,
                display: "inline-block",
                borderRadius: 2,
              }}
            />

            <span>
              {index === 0
                ? `≤ ${formatNumber(breaks[0] ?? 0)}`
                : index < breaks.length
                  ? `${formatNumber(breaks[index - 1])} – ${formatNumber(breaks[index])}`
                  : `> ${formatNumber(breaks[index - 1] ?? 0)}`}
            </span>
          </div>
        ))}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            style={{
              width: 14,
              height: 14,
              background: "#e5e7eb",
              borderRadius: 2,
            }}
          />

          <span>Tidak ada data</span>
        </div>
      </div>
    </div>
  );
}
