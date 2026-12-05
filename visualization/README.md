# visualization/

Komponen grafik (ECharts) dan peta (Leaflet) EDU-MAP. Dikerjakan oleh Anggota 4.

## Aturan
- Komponen hanya menerima data lewat **props**. Komponen tidak memanggil API.
- Anggota 3 yang memasang komponen ke halaman dan menyambungkan ke API.
- Warna jenjang dan status diatur di `charts/chart_theme.ts`. Ubah di sana, bukan di tiap grafik.

## Dependensi (dipasang di `frontend/`)
```
npm install echarts leaflet react-leaflet
npm install -D @types/leaflet
```

## Daftar grafik
| Komponen | Dipakai untuk |
|---|---|
| `BarChart` | Ranking wilayah, distribusi jenjang |
| `StackedBarChart` | Komposisi jenjang per wilayah (mode `percent` untuk 100%) |
| `GroupedBarChart` | Negeri vs swasta |
| `DonutChart` | Proporsi status |
| `TreemapChart` | Komposisi hierarkis dengan drill-down |
| `HeatmapChart` | Jenjang × wilayah |

Coba semuanya lewat `charts/demo_charts.tsx`.

## Peta (`maps/`)
| File | Fungsi |
|---|---|
| `choropleth_map.tsx` | Peta provinsi berwarna, tooltip, sorotan, klik wilayah, legenda |
| `geojson_utils.ts` | Normalisasi nama wilayah, pencocokan data ke GeoJSON, skala warna kuantil |
| `demo_map.tsx` | Halaman uji dengan data contoh |

GeoJSON: `data/geojson/provinsi.geojson` (38 provinsi, kunci `id`, `KODE_PROV`, `PROVINSI`).
Kode wilayah dataset (mis. `020000`) berbeda dengan kode GeoJSON (mis. `32`), jadi pencocokan lewat NAMA.
Salin GeoJSON ke `frontend/public/geojson/` agar bisa dimuat dengan `fetch("/geojson/provinsi.geojson")`.
