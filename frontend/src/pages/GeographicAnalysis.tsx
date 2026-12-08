import { useEffect, useMemo, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import type { FeatureCollection } from 'geojson';

import {
  School,
  MapPinned,
  Building2,
  Map,
  LoaderCircle,
  Search,
  Users,
} from 'lucide-react';

import {
  getGeographic,
  getGeographicProvinces,
  getGeographicKabupaten,
  getKabupatenDetail,
  getKabupatenKecamatan,
  getKabupatenLevels,
} from '../services/geographic.service';

import type {
  GeographicData,
  ProvinceData,
  KabupatenDistribution,
  KabupatenDetail,
  KecamatanDistribution,
  EducationLevelDistribution,
} from '../types/geographic.types';


import { schoolAggregates } from '../../../visualization/charts/school_aggregates';
import KabupatenChoroplethMap from '../../../visualization/maps/kabupaten_choropleth_map';
import { kabupatenKey } from '../../../visualization/maps/geojson_utils';

function prepareGeoJSON(data: FeatureCollection): FeatureCollection {
  const features = data.features.map((feature, index) => {
    const properties = (feature.properties ?? {}) as Record<string, unknown>;

    const nameKeys = [
      'name',
      'NAME_2',
      'name_2',
      'kabupaten',
      'KABUPATEN',
      'WADMKK',
      'NAMOBJ',
      'KAB_KOTA',
      'kab_kota',
      'nama',
      'NAMA',
    ];

    const codeKeys = [
      'code',
      'id',
      'KODE',
      'KODE_KAB',
      'KODE_WIL',
      'KODE_KABKOT',
      'ID_2',
      'fid',
      'OBJECTID',
    ];

    const findValue = (keys: string[]) => {
      for (const key of keys) {
        const value = properties[key];

        if (
          value !== undefined &&
          value !== null &&
          String(value).trim() !== ''
        ) {
          return String(value).trim();
        }
      }

      return '';
    };

    const name = findValue(nameKeys);
    const code = findValue(codeKeys) || String(index);

    return {
      ...feature,
      properties: {
        ...properties,
        name,
        code,
      },
    };
  });

  return {
    ...data,
    features,
  } as FeatureCollection;
}

function GeographicAnalysis() {
  const [summary, setSummary] = useState<GeographicData | null>(null);
  const [provinces, setProvinces] = useState<ProvinceData[]>([]);
  const [kabupatenList, setKabupatenList] = useState<KabupatenDistribution[]>([]);

  const [selectedKabupaten, setSelectedKabupaten] = useState('');
  const [selectedFeatureId, setSelectedFeatureId] = useState<string | null>(null);

  const [kabupatenDetail, setKabupatenDetail] =
    useState<KabupatenDetail | null>(null);
  const [kecamatan, setKecamatan] = useState<KecamatanDistribution[]>([]);
  const [levels, setLevels] = useState<EducationLevelDistribution[]>([]);

  const [geojson, setGeojson] = useState<FeatureCollection | null>(null);
  const [mapLoading, setMapLoading] = useState(true);
  const [mapError, setMapError] = useState('');

  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState('');
  const [detailError, setDetailError] = useState('');

  const [searchKabupaten, setSearchKabupaten] = useState('');
  const [showAllKabupaten, setShowAllKabupaten] = useState(false);

  const formatNumber = (value: number) =>
    new Intl.NumberFormat('id-ID').format(value);

  const formatCompact = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);

  // Mengambil data utama dari backend.
  useEffect(() => {
    const fetchGeographicData = async () => {
      try {
        const [
          summaryResponse,
          provinceResponse,
          kabupatenResponse,
        ] = await Promise.all([
          getGeographic(),
          getGeographicProvinces(),
          getGeographicKabupaten(),
        ]);

        if (
          !summaryResponse.success ||
          !provinceResponse.success ||
          !kabupatenResponse.success
        ) {
          throw new Error('Data geografis gagal dimuat.');
        }

        setSummary(summaryResponse.data);
        setProvinces(provinceResponse.data);
        setKabupatenList(kabupatenResponse.data);

        if (kabupatenResponse.data.length > 0) {
          setSelectedKabupaten(kabupatenResponse.data[0].kabupaten);
        }
      } catch {
        setError('Tidak dapat memuat data geografis dari server backend.');
      } finally {
        setLoading(false);
      }
    };

    fetchGeographicData();
  }, []);

  // Mengambil GeoJSON untuk peta kabupaten/kota.
  useEffect(() => {
    const fetchMapData = async () => {
      try {
        const response = await fetch('/geojson/kab_kota.geojson');

        if (!response.ok) {
          throw new Error('File GeoJSON tidak ditemukan.');
        }

        const data = (await response.json()) as FeatureCollection;
        setGeojson(prepareGeoJSON(data));
      } catch {
        setMapError(
          'Peta gagal dimuat. Periksa file frontend/public/geojson/kab_kota.geojson.'
        );
      } finally {
        setMapLoading(false);
      }
    };

    fetchMapData();
  }, []);

  // Menghubungkan pilihan dropdown dengan fitur peta.
  useEffect(() => {
    if (!geojson || !selectedKabupaten) {
      setSelectedFeatureId(null);
      return;
    }

    const selectedKey = kabupatenKey(selectedKabupaten);

    const selectedFeature = geojson.features.find((feature) => {
      const properties = (feature.properties ?? {}) as Record<string, unknown>;
      const featureName = String(properties.name ?? '');

      return kabupatenKey(featureName) === selectedKey;
    });

    const properties = (selectedFeature?.properties ?? {}) as Record<
      string,
      unknown
    >;

    setSelectedFeatureId(
      selectedFeature ? String(properties.code ?? '') : null
    );
  }, [geojson, selectedKabupaten]);

  // Mengambil detail kabupaten/kota yang dipilih.
  useEffect(() => {
    if (!selectedKabupaten) return;

    let active = true;

    const fetchKabupatenData = async () => {
      setDetailLoading(true);
      setDetailError('');

      setKabupatenDetail(null);
      setKecamatan([]);
      setLevels([]);

      try {
        const [
          detailResponse,
          kecamatanResponse,
          levelsResponse,
        ] = await Promise.all([
          getKabupatenDetail(selectedKabupaten),
          getKabupatenKecamatan(selectedKabupaten),
          getKabupatenLevels(selectedKabupaten),
        ]);

        if (
          !detailResponse.success ||
          !kecamatanResponse.success ||
          !levelsResponse.success
        ) {
          throw new Error('Detail wilayah gagal dimuat.');
        }

        if (active) {
          setKabupatenDetail(detailResponse.data);
          setKecamatan(kecamatanResponse.data);
          setLevels(levelsResponse.data);
        }
      } catch {
        if (active) {
          setDetailError(
            'Tidak dapat memuat detail kabupaten/kota yang dipilih.'
          );
        }
      } finally {
        if (active) {
          setDetailLoading(false);
        }
      }
    };

    fetchKabupatenData();

    return () => {
      active = false;
    };
  }, [selectedKabupaten]);

  // Menghubungkan klik peta dengan pilihan kabupaten/kota.
  const handleMapRegionClick = (
    featureId: string,
    regionName: string
  ) => {
    setSelectedFeatureId(featureId);

    const selected = kabupatenList.find(
      (item) =>
        kabupatenKey(item.kabupaten) === kabupatenKey(regionName)
    );

    if (selected) {
      setSelectedKabupaten(selected.kabupaten);
    }
  };

  // Data agregat untuk peta.
  const mapData = useMemo(
    () => schoolAggregates?.kabupaten ?? [],
    []
  );

  // Grafik 10 provinsi dengan peserta didik terbanyak.
  const provinceChartOption = useMemo(() => {
    const sorted = [...provinces]
      .sort(
        (a, b) =>
          b.total_peserta_didik - a.total_peserta_didik
      )
      .slice(0, 10)
      .reverse();

    return {
      animationDuration: 700,
      tooltip: {
        trigger: 'item',
        confine: true,
        formatter: (params: { name: string; value: number }) =>
          `${params.name}<br/>Peserta didik: ${formatNumber(params.value)}`,
      },
      grid: {
        left: 145,
        right: 35,
        top: 20,
        bottom: 45,
        containLabel: true,
      },
      xAxis: {
        type: 'value',
        name: 'Jumlah Peserta Didik',
        nameLocation: 'middle',
        nameGap: 30,
        axisLabel: {
          color: '#64748b',
          fontSize: 11,
          formatter: formatCompact,
        },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: sorted.map((item) => item.nama_wilayah),
        axisLabel: {
          color: '#64748b',
          fontSize: 11,
          width: 130,
          overflow: 'truncate',
        },
      },
      series: [
        {
          type: 'bar',
          data: sorted.map((item) => item.total_peserta_didik),
          barMaxWidth: 28,
          itemStyle: {
            color: '#2563eb',
            borderRadius: [0, 7, 7, 0],
          },
        },
      ],
    };
  }, [provinces]);

  // Grafik 10 kabupaten/kota dengan sekolah terbanyak.
  const kabupatenChartOption = useMemo(() => {
    const sorted = [...kabupatenList]
      .sort((a, b) => b.total_sekolah - a.total_sekolah)
      .slice(0, 10)
      .reverse();

    return {
      animationDuration: 700,
      tooltip: {
        trigger: 'item',
        confine: true,
        formatter: (params: { name: string; value: number }) =>
          `${params.name}<br/>Jumlah sekolah: ${formatNumber(params.value)}`,
      },
      grid: {
        left: 155,
        right: 35,
        top: 20,
        bottom: 45,
        containLabel: true,
      },
      xAxis: {
        type: 'value',
        name: 'Jumlah Sekolah',
        nameLocation: 'middle',
        nameGap: 30,
        axisLabel: {
          color: '#64748b',
          fontSize: 11,
          formatter: formatCompact,
        },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: sorted.map((item) => item.kabupaten),
        axisLabel: {
          color: '#64748b',
          fontSize: 11,
          width: 140,
          overflow: 'truncate',
        },
      },
      series: [
        {
          type: 'bar',
          data: sorted.map((item) => item.total_sekolah),
          barMaxWidth: 28,
          itemStyle: {
            color: '#2563eb',
            borderRadius: [0, 7, 7, 0],
          },
        },
      ],
    };
  }, [kabupatenList]);

  // Grafik distribusi sekolah per kecamatan.
  const kecamatanChartOption = useMemo(() => {
    const sorted = [...kecamatan].sort(
      (a, b) => b.total_sekolah - a.total_sekolah
    );

    return {
      animationDuration: 700,
      tooltip: {
        trigger: 'item',
        confine: true,
        formatter: (params: { name: string; value: number }) =>
          `${params.name}<br/>Jumlah sekolah: ${formatNumber(params.value)}`,
      },
      grid: {
        left: 180,
        right: 45,
        top: 20,
        bottom: 65,
        containLabel: true,
      },
      xAxis: {
        type: 'value',
        min: 0,
        splitNumber: 5,
        name: 'Jumlah Sekolah',
        nameLocation: 'middle',
        nameGap: 38,
        axisLabel: {
          color: '#64748b',
          fontSize: 11,
          margin: 12,
          hideOverlap: true,
          formatter: (value: number) => formatNumber(value),
        },
        splitLine: {
          show: true,
          lineStyle: {
            color: '#e2e8f0',
            type: 'dashed',
          },
        },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: sorted.map((item) => item.kecamatan),
        axisLabel: {
          color: '#64748b',
          fontSize: 11,
          width: 160,
          overflow: 'truncate',
          margin: 12,
        },
      },
      series: [
        {
          type: 'bar',
          data: sorted.map((item) => item.total_sekolah),
          barMaxWidth: 18,
          itemStyle: {
            color: '#2563eb',
            borderRadius: [0, 7, 7, 0],
          },
        },
      ],
    };
  }, [kecamatan]);

  // Grafik donut distribusi jenjang pendidikan.
  const levelsChartOption = useMemo(
    () => ({
      animationDuration: 700,
      tooltip: {
        trigger: 'item',
        confine: true,
        formatter: '{b}: {c} ({d}%)',
      },
      legend: {
        orient: 'horizontal',
        bottom: 5,
        left: 'center',
        width: '95%',
        itemWidth: 14,
        itemHeight: 10,
        itemGap: 16,
        textStyle: {
          fontSize: 11,
          color: '#64748b',
        },
      },
      series: [
        {
          type: 'pie',
          radius: ['42%', '65%'],
          center: ['50%', '43%'],
          avoidLabelOverlap: true,
          data: levels.map((item) => ({
            name: item.jenjang,
            value: item.jumlah,
          })),
          label: {
            show: false,
          },
          emphasis: {
            scale: true,
            label: {
              show: true,
              fontSize: 12,
              fontWeight: 'bold',
              formatter: '{b}\n{d}%',
            },
          },
        },
      ],
    }),
    [levels]
  );

  // Filter tabel kabupaten/kota.
  const filteredKabupaten = useMemo(
    () =>
      kabupatenList.filter((item) =>
        item.kabupaten
          .toLowerCase()
          .includes(searchKabupaten.toLowerCase())
      ),
    [kabupatenList, searchKabupaten]
  );

  const displayedKabupaten = showAllKabupaten
    ? filteredKabupaten
    : filteredKabupaten.slice(0, 15);

  const chartCard =
    'min-w-0 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm';

  const sourceText = 'mt-3 text-xs text-slate-400';

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-20 text-slate-500">
        <LoaderCircle className="animate-spin" size={22} />
        Memuat data geografis...
      </div>
    );
  }

  if (error || !summary) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
        {error || 'Data geografis tidak tersedia.'}
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Sekolah',
      value: summary.total_sekolah,
      icon: School,
    },
    {
      title: 'Total Provinsi',
      value: summary.total_provinsi,
      icon: MapPinned,
    },
    {
      title: 'Kabupaten/Kota',
      value: summary.total_kabupaten_kota,
      icon: Building2,
    },
    {
      title: 'Total Kecamatan',
      value: summary.total_kecamatan,
      icon: Map,
    },
  ];

  return (
    <section className="min-w-0 w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Geographic Analysis
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Analisis persebaran sekolah dan peserta didik berdasarkan
          wilayah administratif di Indonesia.
        </p>
      </div>

      {/* Kartu statistik */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <div className="shrink-0 rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-5 break-words text-2xl font-bold text-slate-900">
                {formatNumber(stat.value)}
              </p>
            </div>
          );
        })}
      </div>

      {/* Peta choropleth kabupaten/kota */}
      <div className="mt-8">
        <div className={chartCard}>
          <div className="mb-4">
            <h3 className="font-semibold text-slate-800">
              Peta Persebaran Sekolah Indonesia
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Distribusi jumlah sekolah negeri dan swasta pada setiap
              kabupaten/kota. Klik wilayah untuk melihat analisis detail.
            </p>
          </div>

          {mapLoading ? (
            <div className="flex items-center justify-center gap-3 py-24 text-slate-500">
              <LoaderCircle className="animate-spin" size={22} />
              Memuat peta Indonesia...
            </div>
          ) : mapError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {mapError}
            </div>
          ) : geojson && mapData.length > 0 ? (
            <KabupatenChoroplethMap
              geojson={geojson}
              data={mapData}
              selectedFeatureId={selectedFeatureId}
              height={560}
              onRegionClick={handleMapRegionClick}
            />
          ) : (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
              Data peta atau agregasi sekolah tidak tersedia.
            </div>
          )}

          <p className={sourceText}>
            Sumber: EDU-MAP — agregasi data sekolah berdasarkan kabupaten/kota.
            Wilayah tanpa data ditampilkan dengan warna abu-abu.
          </p>
        </div>
      </div>

      {/* Distribusi peserta didik per provinsi */}
      <div className="mt-5">
        <div className={chartCard}>
          <h3 className="font-semibold text-slate-800">
            Distribusi Peserta Didik per Provinsi
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            10 provinsi dengan jumlah peserta didik terbanyak.
          </p>

          <ReactECharts
            option={provinceChartOption}
            style={{ height: 440, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />

          <p className={sourceText}>
            Sumber: EDU-MAP API — data peserta didik, bukan jumlah sekolah.
          </p>
        </div>
      </div>

      {/* Distribusi sekolah per kabupaten/kota */}
      <div className="mt-5">
        <div className={chartCard}>
          <h3 className="font-semibold text-slate-800">
            Distribusi Sekolah per Kabupaten/Kota
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            10 kabupaten/kota dengan jumlah sekolah terbanyak.
          </p>

          <ReactECharts
            option={kabupatenChartOption}
            style={{ height: 440, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      {/* Tabel seluruh kabupaten/kota */}
      <div className="mt-5">
        <div className={chartCard}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-semibold text-slate-800">
                Data Sekolah Kabupaten/Kota
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Cari dan lihat distribusi sekolah di seluruh wilayah.
              </p>
            </div>

            <div className="relative w-full sm:max-w-xs">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={searchKabupaten}
                onChange={(event) => {
                  setSearchKabupaten(event.target.value);
                  setShowAllKabupaten(false);
                }}
                placeholder="Cari kabupaten/kota..."
                className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[440px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                  <th className="px-3 py-3 font-semibold">No.</th>
                  <th className="px-3 py-3 font-semibold">
                    Kabupaten/Kota
                  </th>
                  <th className="px-3 py-3 text-right font-semibold">
                    Total Sekolah
                  </th>
                </tr>
              </thead>

              <tbody>
                {displayedKabupaten.map((item, index) => (
                  <tr
                    key={item.kabupaten}
                    className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                  >
                    <td className="px-3 py-3 text-slate-500">
                      {index + 1}
                    </td>

                    <td className="px-3 py-3 font-medium text-slate-700">
                      {item.kabupaten}
                    </td>

                    <td className="px-3 py-3 text-right font-semibold text-slate-800">
                      {formatNumber(item.total_sekolah)}
                    </td>
                  </tr>
                ))}

                {displayedKabupaten.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-3 py-8 text-center text-slate-500"
                    >
                      Kabupaten/kota tidak ditemukan.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {filteredKabupaten.length > 15 && (
            <button
              type="button"
              onClick={() =>
                setShowAllKabupaten(!showAllKabupaten)
              }
              className="mt-4 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
            >
              {showAllKabupaten
                ? 'Tampilkan lebih sedikit'
                : `Tampilkan semua (${filteredKabupaten.length} wilayah)`}
            </button>
          )}

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      {/* Analisis detail kabupaten/kota */}
      <div className="mt-8">
        <div className={chartCard}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-semibold text-slate-800">
                Analisis Detail Wilayah
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Pilih kabupaten/kota atau klik wilayah pada peta untuk
                melihat distribusi sekolah lebih rinci.
              </p>
            </div>

            <select
              value={selectedKabupaten}
              onChange={(event) =>
                setSelectedKabupaten(event.target.value)
              }
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:max-w-xs"
            >
              {kabupatenList.map((item) => (
                <option
                  key={item.kabupaten}
                  value={item.kabupaten}
                >
                  {item.kabupaten}
                </option>
              ))}
            </select>
          </div>

          {detailLoading ? (
            <div className="flex items-center justify-center gap-3 py-16 text-slate-500">
              <LoaderCircle className="animate-spin" size={22} />
              Memuat detail wilayah...
            </div>
          ) : detailError ? (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {detailError}
            </div>
          ) : kabupatenDetail ? (
            <>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-3 text-slate-500">
                    <School size={20} className="text-blue-600" />
                    <span className="text-sm font-medium">
                      Total Sekolah
                    </span>
                  </div>

                  <p className="mt-3 text-2xl font-bold text-slate-900">
                    {formatNumber(kabupatenDetail.total_sekolah)}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <div className="flex items-center gap-3 text-slate-500">
                    <MapPinned size={20} className="text-blue-600" />
                    <span className="text-sm font-medium">
                      Total Kecamatan
                    </span>
                  </div>

                  <p className="mt-3 text-2xl font-bold text-slate-900">
                    {formatNumber(kabupatenDetail.total_kecamatan)}
                  </p>
                </div>
              </div>

              {/* Distribusi sekolah per kecamatan */}
              <div className="mt-6 min-w-0 rounded-xl border border-slate-200 p-4 sm:p-6">
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Distribusi Sekolah per Kecamatan
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    Jumlah sekolah pada setiap kecamatan, diurutkan dari
                    jumlah terbanyak.
                  </p>
                </div>

                {kecamatan.length > 0 ? (
                  <ReactECharts
                    option={kecamatanChartOption}
                    style={{
                      height: Math.max(620, kecamatan.length * 19 + 110),
                      width: '100%',
                    }}
                    opts={{ renderer: 'canvas' }}
                    notMerge
                    lazyUpdate
                  />
                ) : (
                  <p className="py-12 text-center text-sm text-slate-500">
                    Data kecamatan tidak tersedia.
                  </p>
                )}
              </div>

              {/* Distribusi jenjang pendidikan */}
              <div className="mt-5 min-w-0 rounded-xl border border-slate-200 p-4 sm:p-6">
                <div>
                  <h4 className="font-semibold text-slate-800">
                    Distribusi Jenjang Pendidikan
                  </h4>

                  <p className="mt-1 text-xs text-slate-500">
                    Komposisi sekolah berdasarkan kelompok jenjang pendidikan.
                  </p>
                </div>

                {levels.length > 0 ? (
                  <div className="mx-auto w-full max-w-2xl">
                    <ReactECharts
                      option={levelsChartOption}
                      style={{ height: 400, width: '100%' }}
                      opts={{ renderer: 'canvas' }}
                      notMerge
                      lazyUpdate
                    />
                  </div>
                ) : (
                  <p className="py-12 text-center text-sm text-slate-500">
                    Data jenjang pendidikan tidak tersedia.
                  </p>
                )}
              </div>
            </>
          ) : (
            <p className="py-12 text-center text-sm text-slate-500">
              Pilih kabupaten/kota untuk melihat detail wilayah.
            </p>
          )}

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      {/* Keterangan sumber dan satuan data */}
      <div className="mt-5 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
        <Users size={19} className="mt-0.5 shrink-0 text-blue-600" />

        <p className="text-xs leading-relaxed text-blue-800">
          Data provinsi menunjukkan jumlah peserta didik, sedangkan
          data kabupaten/kota dan kecamatan menunjukkan jumlah sekolah.
          Kedua indikator tersebut memiliki satuan pengukuran yang
          berbeda.
        </p>
      </div>
    </section>
  );
}

export default GeographicAnalysis;