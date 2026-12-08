import { useCallback, useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';
import {
  School,
  Building2,
  GraduationCap,
  MapPinned,
  LoaderCircle,
  RefreshCw,
  BarChart3,
  PieChart,
  LayoutGrid,
} from 'lucide-react';

import { getAnalysis } from '../services/analysis.service';
import type { AnalysisData } from '../types/analysis.types';
import HeatmapChart from '../../../visualization/charts/heatmap_chart';
import { schoolAggregates } from '../../../visualization/charts/school_aggregates';

const COLORS = [
  '#2563EB',
  '#0F766E',
  '#7C3AED',
  '#D97706',
  '#0891B2',
  '#DB2777',
  '#64748B',
  '#65A30D',
  '#9333EA',
  '#EA580C',
];

const formatNumber = (value: number) =>
  new Intl.NumberFormat('id-ID').format(value);

const formatCompact = (value: number) =>
  new Intl.NumberFormat('id-ID', {
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value);

function Analysis() {
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchAnalysis = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await getAnalysis();

      if (response.success) {
        setAnalysis(response.data);
      } else {
        setError('Data analisis gagal dimuat.');
      }
    } catch {
      setError('Tidak dapat terhubung ke server backend.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchAnalysis();
  }, [fetchAnalysis]);

  const cardClass =
    'min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm';

  const sourceClass = 'mt-3 text-xs text-slate-400';

  const createBarOption = (
    data: { kategori: string; jumlah: number }[]
  ): EChartsOption => {
    const sorted = [...data].sort((a, b) => b.jumlah - a.jumlah);

    return {
      animationDuration: 700,
      grid: {
        left: 150,
        right: 35,
        top: 20,
        bottom: 45,
        containLabel: true,
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        confine: true,
        formatter: (params: unknown) => {
          const item = Array.isArray(params)
            ? (params[0] as { name: string; value: number })
            : null;

          return item
            ? `<strong>${item.name}</strong><br/>Jumlah sekolah: ${formatNumber(item.value)}`
            : '';
        },
      },
      xAxis: {
        type: 'value',
        name: 'Jumlah Sekolah',
        nameLocation: 'middle',
        nameGap: 32,
        nameTextStyle: { color: '#64748b', fontSize: 11 },
        axisLabel: {
          color: '#64748b',
          fontSize: 11,
          formatter: (value: number) => formatCompact(value),
        },
        splitLine: { lineStyle: { color: '#f1f5f9' } },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: sorted.map((item) => item.kategori),
        axisLabel: {
          color: '#475569',
          fontSize: 11,
          width: 135,
          overflow: 'truncate',
          margin: 12,
        },
        axisLine: { show: false },
        axisTick: { show: false },
      },
      series: [
        {
          type: 'bar',
          data: sorted.map((item) => item.jumlah),
          barMaxWidth: 28,
          itemStyle: {
            color: COLORS[0],
            borderRadius: [0, 6, 6, 0],
          },
          emphasis: {
            itemStyle: { color: '#1D4ED8' },
          },
        },
      ],
    };
  };

  const createPieOption = (
    data: { kategori: string; jumlah: number }[],
    donut = false
  ): EChartsOption => ({
    animationDuration: 700,
    color: COLORS,
    tooltip: {
      trigger: 'item',
      confine: true,
      formatter: (params: unknown) => {
        const item = params as {
          name: string;
          value: number;
          percent: number;
        };

        return `<strong>${item.name}</strong><br/>Jumlah: ${formatNumber(item.value)}<br/>Persentase: ${item.percent}%`;
      },
    },
    legend: {
      type: 'scroll',
      orient: 'horizontal',
      bottom: 0,
      left: 'center',
      textStyle: { color: '#64748b', fontSize: 11 },
      pageTextStyle: { color: '#64748b' },
    },
    series: [
      {
        type: 'pie',
        radius: donut ? ['43%', '67%'] : ['0%', '65%'],
        center: ['50%', '43%'],
        avoidLabelOverlap: true,
        minAngle: 2,
        data: data.map((item) => ({
          name: item.kategori,
          value: item.jumlah,
        })),
        label: {
          show: true,
          color: '#475569',
          fontSize: 11,
          formatter: '{d}%',
        },
        labelLine: {
          length: 10,
          length2: 8,
        },
        emphasis: {
          scale: true,
          scaleSize: 7,
          label: {
            show: true,
            fontSize: 12,
            fontWeight: 'bold',
            formatter: '{b}\n{d}%',
          },
        },
      },
    ],
  });

  const createRegionalOption = (
    data: { kabupaten: string; total_sekolah: number }[]
  ): EChartsOption => {
    const sorted = [...data]
      .sort((a, b) => b.total_sekolah - a.total_sekolah)
      .slice(0, 10)
      .reverse();

    return {
      animationDuration: 700,
      grid: {
        left: 145,
        right: 45,
        top: 20,
        bottom: 45,
        containLabel: true,
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        confine: true,
        formatter: (params: unknown) => {
          const item = Array.isArray(params)
            ? (params[0] as { name: string; value: number })
            : null;

          return item
            ? `<strong>${item.name}</strong><br/>Jumlah sekolah: ${formatNumber(item.value)}`
            : '';
        },
      },
      xAxis: {
        type: 'value',
        name: 'Jumlah Sekolah',
        nameLocation: 'middle',
        nameGap: 32,
        nameTextStyle: { color: '#64748b', fontSize: 11 },
        axisLabel: {
          color: '#64748b',
          fontSize: 11,
          formatter: (value: number) => formatCompact(value),
        },
        splitLine: { lineStyle: { color: '#f1f5f9' } },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: sorted.map((item) => item.kabupaten),
        axisLabel: {
          color: '#475569',
          fontSize: 11,
          width: 130,
          overflow: 'truncate',
        },
        axisLine: { show: false },
        axisTick: { show: false },
      },
      series: [
        {
          type: 'bar',
          data: sorted.map((item) => item.total_sekolah),
          barMaxWidth: 28,
          itemStyle: {
            color: COLORS[0],
            borderRadius: [0, 6, 6, 0],
          },
        },
      ],
    };
  };

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center gap-3 text-slate-500">
        <LoaderCircle className="animate-spin" size={22} />
        <span className="text-sm">Memuat data analisis...</span>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <BarChart3 size={36} className="mb-3 text-slate-300" />
        <h3 className="font-semibold text-slate-800">
          Data analisis belum tersedia
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          {error || 'Terjadi kesalahan saat mengambil data.'}
        </p>
        <button
          onClick={() => void fetchAnalysis()}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <RefreshCw size={16} />
          Coba Lagi
        </button>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Sekolah',
      value: analysis.summary.total_sekolah,
      icon: School,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      title: 'Sekolah Negeri',
      value: analysis.summary.sekolah_negeri,
      icon: Building2,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'Sekolah Swasta',
      value: analysis.summary.sekolah_swasta,
      icon: GraduationCap,
      color: 'bg-cyan-50 text-cyan-700',
    },
    {
      title: 'Kabupaten/Kota',
      value: analysis.summary.total_kabupaten_kota,
      icon: MapPinned,
      color: 'bg-violet-50 text-violet-600',
    },
  ];

  // ===== Data Heatmap =====
  // Diambil dari data agregasi (bukan dummy), 15 kabupaten/kota teratas.
  // Kategori jenjang diekstrak dinamis dari key aktual properti `jenjang`.
  const heatmapData = (() => {
    const kabupatenList = schoolAggregates?.kabupaten ?? [];

    if (kabupatenList.length === 0) {
      return {
        xLabels: [] as string[],
        yLabels: [] as string[],
        matrix: [] as number[][],
      };
    }

    const topKabupaten = [...kabupatenList]
      .sort((a, b) => b.total - a.total)
      .slice(0, 15);

    const jenjangKeys = Array.from(
      new Set(
        topKabupaten.flatMap((row) => Object.keys(row.jenjang ?? {}))
      )
    );

    const yLabels = topKabupaten.map((row) => row.name);

    const matrix = topKabupaten.map((row) =>
      jenjangKeys.map((key) => row.jenjang?.[key] ?? 0)
    );

    return { xLabels: jenjangKeys, yLabels, matrix };
  })();

  return (
    <section className="min-w-0 w-full">
      <div className="mb-7">
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600">
          <BarChart3 size={17} />
          Pusat Analisis Data
        </div>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
          Analisis Pendidikan
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
          Gambaran distribusi, karakteristik, dan persebaran satuan pendidikan
          di seluruh wilayah Indonesia.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>
              <p className="mt-5 text-2xl font-bold tracking-tight text-slate-900">
                {formatNumber(stat.value)}
              </p>
            </div>
          );
        })}
      </div>

      {/* Heatmap: Komposisi Jenjang Pendidikan per Kabupaten/Kota */}
      <div className="mt-8">
        <div className={cardClass}>
          <div className="mb-2 flex items-center gap-2">
            <LayoutGrid size={18} className="text-blue-600" />
            <h3 className="font-semibold text-slate-800">
              Komposisi Jenjang Pendidikan per Kabupaten/Kota
            </h3>
          </div>
          <p className="text-sm text-slate-500">
            Distribusi proporsi sekolah berdasarkan jenjang pendidikan pada 15
            kabupaten/kota dengan jumlah sekolah terbanyak.
          </p>
          <div className="mt-4">
            <HeatmapChart
              xLabels={heatmapData.xLabels}
              yLabels={heatmapData.yLabels}
              matrix={heatmapData.matrix}
              percentOfRow
            />
          </div>
          <p className={sourceClass}>Sumber: Data Agregasi Sekolah EDU-MAP</p>
        </div>
      </div>

      <div className="mt-8">
        <div className={cardClass}>
          <div className="mb-2 flex items-center gap-2">
            <BarChart3 size={18} className="text-blue-600" />
            <h3 className="font-semibold text-slate-800">
              Distribusi Berdasarkan Jenjang
            </h3>
          </div>
          <p className="text-sm text-slate-500">
            Jumlah satuan pendidikan pada setiap jenjang.
          </p>
          <ReactECharts
            option={createBarOption(analysis.jenjang)}
            style={{
              height: Math.max(300, analysis.jenjang.length * 48 + 90),
              width: '100%',
            }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />
          <p className={sourceClass}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className={cardClass}>
          <div className="mb-2 flex items-center gap-2">
            <PieChart size={18} className="text-blue-600" />
            <h3 className="font-semibold text-slate-800">
              Distribusi Berdasarkan Jenis
            </h3>
          </div>
          <p className="text-sm text-slate-500">
            Komposisi satuan pendidikan berdasarkan jenisnya.
          </p>
          <ReactECharts
            option={createPieOption(analysis.jenis, true)}
            style={{ height: 350, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />
          <p className={sourceClass}>Sumber: EDU-MAP API</p>
        </div>

        <div className={cardClass}>
          <div className="mb-2 flex items-center gap-2">
            <PieChart size={18} className="text-blue-600" />
            <h3 className="font-semibold text-slate-800">
              Distribusi Berdasarkan Jalur
            </h3>
          </div>
          <p className="text-sm text-slate-500">
            Komposisi satuan pendidikan berdasarkan jalur penyelenggaraannya.
          </p>
          <ReactECharts
            option={createPieOption(analysis.jalur, true)}
            style={{ height: 350, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />
          <p className={sourceClass}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      <div className="mt-5">
        <div className={cardClass}>
          <div className="mb-2 flex items-center gap-2">
            <PieChart size={18} className="text-blue-600" />
            <h3 className="font-semibold text-slate-800">
              Distribusi Berdasarkan Status
            </h3>
          </div>
          <p className="text-sm text-slate-500">
            Perbandingan jumlah sekolah negeri dan swasta.
          </p>
          <ReactECharts
            option={createPieOption(analysis.status, true)}
            style={{ height: 340, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />
          <p className={sourceClass}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      <div className="mt-5">
        <div className={cardClass}>
          <div className="mb-2 flex items-center gap-2">
            <BarChart3 size={18} className="text-blue-600" />
            <h3 className="font-semibold text-slate-800">
              Peringkat Kabupaten/Kota
            </h3>
          </div>
          <p className="text-sm text-slate-500">
            Sepuluh kabupaten/kota dengan jumlah satuan pendidikan terbanyak.
          </p>
          <ReactECharts
            option={createRegionalOption(analysis.regional_ranking)}
            style={{ height: 420, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />
          <p className={sourceClass}>Sumber: EDU-MAP API</p>
        </div>
      </div>
    </section>
  );
}

export default Analysis;