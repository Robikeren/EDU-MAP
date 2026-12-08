
import { useEffect, useState } from 'react';
import {
  School,
  Building2,
  GraduationCap,
  MapPinned,
  Map,
  Users,
  LoaderCircle,
  AlertCircle,
  RefreshCw,
  TrendingUp,
} from 'lucide-react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';

import { getOverview } from '../services/overview.service';
import type { OverviewData } from '../types/overview.types';

const formatNumber = (value: number) =>
  value.toLocaleString('id-ID');

function Overview() {
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchOverview = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getOverview();

      if (response.success) {
        setOverview(response.data);
      } else {
        setError(response.message || 'Data overview gagal dimuat.');
      }
    } catch {
      setError('Tidak dapat terhubung ke server backend.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center gap-3 text-slate-500">
        <LoaderCircle size={32} className="animate-spin text-blue-600" />
        <p className="text-sm font-medium">Memuat data pendidikan Indonesia...</p>
      </div>
    );
  }

  if (error || !overview) {
    return (
      <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-red-200 bg-white p-8 text-center">
        <div className="mb-4 rounded-full bg-red-50 p-4 text-red-500">
          <AlertCircle size={28} />
        </div>

        <h3 className="font-semibold text-slate-800">
          Data tidak dapat ditampilkan
        </h3>

        <p className="mt-2 max-w-md text-sm text-slate-500">
          {error || 'Terjadi kesalahan ketika mengambil data dari server.'}
        </p>

        <button
          type="button"
          onClick={fetchOverview}
          className="mt-5 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Coba Lagi
        </button>
      </div>
    );
  }

  const { summary, distributions, top_regions, region_summary } = overview;
  const totalSekolah = summary.total_sekolah;

  const getPercentage = (value: number) =>
    totalSekolah > 0 ? (value / totalSekolah) * 100 : 0;

  const stats = [
    {
      title: 'Total Sekolah',
      value: summary.total_sekolah,
      icon: School,
      description: 'Satuan pendidikan terdata',
      color: 'blue',
    },
    {
      title: 'Sekolah Negeri',
      value: summary.sekolah_negeri,
      icon: Building2,
      description: `${getPercentage(summary.sekolah_negeri).toFixed(1)}% dari total sekolah`,
      color: 'indigo',
    },
    {
      title: 'Sekolah Swasta',
      value: summary.sekolah_swasta,
      icon: GraduationCap,
      description: `${getPercentage(summary.sekolah_swasta).toFixed(1)}% dari total sekolah`,
      color: 'cyan',
    },
    {
      title: 'Peserta Didik',
      value: region_summary.total_peserta_didik,
      icon: Users,
      description: 'Total peserta didik terdata',
      color: 'violet',
    },
    {
      title: 'Kabupaten/Kota',
      value: summary.total_kabupaten_kota,
      icon: MapPinned,
      description: 'Wilayah administrasi tingkat dua',
      color: 'emerald',
    },
    {
      title: 'Kecamatan',
      value: summary.total_kecamatan,
      icon: Map,
      description: 'Wilayah administrasi kecamatan',
      color: 'orange',
    },
    {
      title: 'Provinsi',
      value: summary.total_provinsi,
      icon: MapPinned,
      description: 'Wilayah administrasi provinsi',
      color: 'rose',
    },
  ];

  const levelChartOption: EChartsOption = {
    color: ['#2563eb', '#0891b2', '#6366f1', '#0d9488', '#8b5cf6', '#f59e0b', '#64748b'],
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      valueFormatter: (value) => formatNumber(Number(value)),
    },
    grid: {
      top: 15,
      right: 25,
      bottom: 20,
      left: 15,
      containLabel: true,
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        color: '#94a3b8',
        formatter: (value: number) => formatNumber(value),
      },
      splitLine: {
        lineStyle: { color: '#f1f5f9' },
      },
    },
    yAxis: {
      type: 'category',
      data: distributions.jenjang.map((item) => item.kategori),
      axisLabel: {
        color: '#475569',
        fontSize: 11,
      },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'bar',
        data: distributions.jenjang.map((item) => item.jumlah),
        barMaxWidth: 24,
        showBackground: true,
        backgroundStyle: {
          color: '#f1f5f9',
          borderRadius: 6,
        },
        itemStyle: {
          borderRadius: [0, 6, 6, 0],
        },
        label: {
          show: true,
          position: 'right',
          color: '#475569',
          fontSize: 10,
          formatter: (params) => formatNumber(Number(params.value)),
        },
      },
    ],
  };

  const statusChartOption: EChartsOption = {
    color: ['#2563eb', '#06b6d4', '#94a3b8'],
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)',
    },
    legend: {
      bottom: 0,
      left: 'center',
      itemWidth: 10,
      itemHeight: 10,
      textStyle: {
        color: '#64748b',
        fontSize: 11,
      },
    },
    series: [
      {
        name: 'Status Sekolah',
        type: 'pie',
        radius: ['55%', '75%'],
        center: ['50%', '43%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 6,
          borderColor: '#ffffff',
          borderWidth: 3,
        },
        label: {
          show: true,
          formatter: '{d}%',
          color: '#475569',
          fontSize: 11,
        },
        labelLine: {
          show: true,
          length: 10,
          length2: 8,
        },
        data: distributions.status.map((item) => ({
          name: item.kategori,
          value: item.jumlah,
        })),
      },
    ],
  };

  const topRegions = [...top_regions]
    .sort((a, b) => b.total_sekolah - a.total_sekolah)
    .slice(0, 10);

  const topRegionChartOption: EChartsOption = {
    color: ['#2563eb'],
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      valueFormatter: (value) => `${formatNumber(Number(value))} sekolah`,
    },
    grid: {
      top: 10,
      right: 25,
      bottom: 20,
      left: 10,
      containLabel: true,
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        color: '#94a3b8',
        fontSize: 10,
        formatter: (value: number) => formatNumber(value),
      },
      splitLine: {
        lineStyle: { color: '#f1f5f9' },
      },
    },
    yAxis: {
      type: 'category',
      inverse: true,
      data: topRegions.map((item) => item.kabupaten),
      axisLabel: {
        color: '#475569',
        fontSize: 10,
        width: 150,
        overflow: 'truncate',
      },
      axisLine: { show: false },
      axisTick: { show: false },
    },
    series: [
      {
        type: 'bar',
        data: topRegions.map((item) => item.total_sekolah),
        barMaxWidth: 20,
        showBackground: true,
        backgroundStyle: {
          color: '#f1f5f9',
          borderRadius: 5,
        },
        itemStyle: {
          borderRadius: [0, 5, 5, 0],
        },
        label: {
          show: true,
          position: 'right',
          color: '#475569',
          fontSize: 10,
          formatter: (params) => formatNumber(Number(params.value)),
        },
      },
    ],
  };

  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    indigo: 'bg-indigo-50 text-indigo-600',
    cyan: 'bg-cyan-50 text-cyan-600',
    violet: 'bg-violet-50 text-violet-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    orange: 'bg-orange-50 text-orange-600',
    rose: 'bg-rose-50 text-rose-600',
  };

  return (
    <section className="space-y-8">
      {/* Introduction */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Education Data Intelligence
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Selamat Datang di EDU-MAP
          </h2>

          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
            Platform eksplorasi dan analisis persebaran satuan pendidikan
            di seluruh Indonesia berdasarkan data yang tersedia.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Data berhasil dimuat
        </div>
      </div>

      {/* KPI Cards */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">
            Ringkasan Statistik
          </h3>
          <span className="text-xs text-slate-400">
            Berdasarkan data EDU-MAP API
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <p className="mt-3 text-2xl font-bold tracking-tight text-slate-900">
                      {formatNumber(stat.value)}
                    </p>
                  </div>

                  <div className={`rounded-xl p-3 ${colorClasses[stat.color]}`}>
                    <Icon size={21} />
                  </div>
                </div>

                <p className="mt-3 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts */}
      <div>
        <div className="mb-4">
          <h3 className="text-sm font-bold text-slate-800">
            Analisis Distribusi Pendidikan
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Visualisasi komposisi satuan pendidikan berdasarkan kategori data.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-2">
              <h4 className="font-semibold text-slate-800">
                Distribusi Berdasarkan Jenjang
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                Jumlah satuan pendidikan pada setiap kelompok jenjang.
              </p>
            </div>

            {distributions.jenjang.length > 0 ? (
              <ReactECharts
                option={levelChartOption}
                style={{ height: Math.max(300, distributions.jenjang.length * 45) }}
                notMerge
                lazyUpdate
              />
            ) : (
              <p className="py-16 text-center text-sm text-slate-400">
                Data jenjang belum tersedia.
              </p>
            )}
          </div>

          <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-2">
              <h4 className="font-semibold text-slate-800">
                Komposisi Status Sekolah
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                Perbandingan satuan pendidikan negeri dan swasta.
              </p>
            </div>

            {distributions.status.length > 0 ? (
              <ReactECharts
                option={statusChartOption}
                style={{ height: 330 }}
                notMerge
                lazyUpdate
              />
            ) : (
              <p className="py-16 text-center text-sm text-slate-400">
                Data status sekolah belum tersedia.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Regional Ranking */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-5">
        <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-3">
          <div className="mb-2 flex items-start justify-between gap-3">
            <div>
              <h4 className="font-semibold text-slate-800">
                10 Wilayah dengan Sekolah Terbanyak
              </h4>
              <p className="mt-1 text-xs text-slate-400">
                Peringkat kabupaten/kota berdasarkan jumlah sekolah.
              </p>
            </div>

            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <TrendingUp size={18} />
            </div>
          </div>

          {topRegions.length > 0 ? (
            <ReactECharts
              option={topRegionChartOption}
              style={{ height: 390 }}
              notMerge
              lazyUpdate
            />
          ) : (
            <p className="py-16 text-center text-sm text-slate-400">
              Data agregasi wilayah belum tersedia.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <h4 className="font-semibold text-slate-800">
            Ringkasan Cakupan Wilayah
          </h4>
          <p className="mt-1 text-xs text-slate-400">
            Cakupan wilayah administratif dalam dataset.
          </p>

          <div className="mt-6 space-y-5">
            {[
              {
                label: 'Provinsi',
                value: summary.total_provinsi,
                icon: MapPinned,
              },
              {
                label: 'Kabupaten/Kota',
                value: summary.total_kabupaten_kota,
                icon: Building2,
              },
              {
                label: 'Kecamatan',
                value: summary.total_kecamatan,
                icon: Map,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center justify-between rounded-xl bg-slate-50 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-white p-2 text-blue-600 shadow-sm">
                      <Icon size={19} />
                    </div>
                    <span className="text-sm font-medium text-slate-600">
                      {item.label}
                    </span>
                  </div>

                  <span className="text-lg font-bold text-slate-900">
                    {formatNumber(item.value)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
            <p className="text-xs font-medium text-blue-700">
              Total Peserta Didik
            </p>
            <p className="mt-2 text-2xl font-bold text-blue-900">
              {formatNumber(region_summary.total_peserta_didik)}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-blue-700/70">
              Jumlah peserta didik berdasarkan agregasi data wilayah.
            </p>
          </div>
        </div>
      </div>

      {/* Data Source */}
      <div className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-5 text-xs text-slate-400 sm:flex-row">
        <p>Data bersumber dari EDU-MAP API.</p>
        <p>Visualisasi diperbarui berdasarkan respons server.</p>
      </div>
    </section>
  );
}

export default Overview;
