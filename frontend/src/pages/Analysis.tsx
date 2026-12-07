
import { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import {
  School,
  Building2,
  GraduationCap,
  MapPinned,
  LoaderCircle,
} from 'lucide-react';

import { getAnalysis } from '../services/analysis.service';
import type { AnalysisData } from '../types/analysis.types';

function Analysis() {
  const [analysis, setAnalysis] = useState<AnalysisData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAnalysis = async () => {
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
    };

    fetchAnalysis();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-3 py-20 text-slate-500">
        <LoaderCircle className="animate-spin" size={22} />
        Memuat data analisis...
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
        {error || 'Data analisis tidak tersedia.'}
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Sekolah',
      value: analysis.summary.total_sekolah,
      icon: School,
    },
    {
      title: 'Sekolah Negeri',
      value: analysis.summary.sekolah_negeri,
      icon: Building2,
    },
    {
      title: 'Sekolah Swasta',
      value: analysis.summary.sekolah_swasta,
      icon: GraduationCap,
    },
    {
      title: 'Kabupaten/Kota',
      value: analysis.summary.total_kabupaten_kota,
      icon: MapPinned,
    },
  ];

  // Format angka agar lebih ringkas.
  const formatNumber = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      notation: 'compact',
      maximumFractionDigits: 1,
    }).format(value);
  };

  // Tooltip menampilkan kategori dan jumlah lengkap.
  const createTooltip = (label: string) => ({
    trigger: 'item' as const,
    confine: true,
    formatter: (params: { name: string; value: number }) => {
      return `
        <div style="max-width:280px;white-space:normal;">
          <strong>${params.name}</strong>
          <br/>
          ${label}: ${params.value.toLocaleString('id-ID')}
        </div>
      `;
    },
  });

  // Grafik horizontal untuk kategori dengan jumlah sedikit.
  const createBarOption = (
    data: { kategori: string; jumlah: number }[]
  ) => {
    const sortedData = [...data].sort(
      (a, b) => b.jumlah - a.jumlah
    );

    return {
      animationDuration: 700,
      tooltip: createTooltip('Jumlah sekolah'),
      grid: {
        left: 230,
        right: 35,
        top: 25,
        bottom: 55,
        containLabel: true,
      },
      xAxis: {
        type: 'value',
        name: 'Jumlah Sekolah',
        nameLocation: 'middle',
        nameGap: 35,
        nameTextStyle: {
          fontSize: 12,
          color: '#64748b',
        },
        splitNumber: 5,
        axisLabel: {
          fontSize: 11,
          color: '#64748b',
          formatter: formatNumber,
          hideOverlap: true,
        },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: sortedData.map((item) => item.kategori),
        axisLabel: {
          fontSize: 11,
          color: '#64748b',
          width: 210,
          overflow: 'truncate',
          margin: 14,
        },
      },
      series: [
        {
          type: 'bar',
          data: sortedData.map((item) => item.jumlah),
          barMaxWidth: 32,
          itemStyle: {
            color: '#2563eb',
            borderRadius: [0, 7, 7, 0],
          },
          emphasis: {
            itemStyle: {
              color: '#1d4ed8',
            },
          },
        },
      ],
    };
  };

  // Grafik Bentuk: seluruh kategori ditampilkan tanpa scrollbar.
  const createHorizontalBarOption = (
    data: { kategori: string; jumlah: number }[]
  ) => {
    const sortedData = [...data].sort(
      (a, b) => b.jumlah - a.jumlah
    );

    return {
      animationDuration: 700,
      tooltip: createTooltip('Jumlah sekolah'),
      grid: {
        left: 230,
        right: 35,
        top: 25,
        bottom: 55,
        containLabel: true,
      },
      xAxis: {
        type: 'value',
        name: 'Jumlah Sekolah',
        nameLocation: 'middle',
        nameGap: 35,
        nameTextStyle: {
          fontSize: 12,
          color: '#64748b',
        },
        splitNumber: 5,
        axisLabel: {
          fontSize: 11,
          color: '#64748b',
          formatter: formatNumber,
          hideOverlap: true,
        },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: sortedData.map((item) => item.kategori),
        axisLabel: {
          fontSize: 11,
          color: '#64748b',
          width: 210,
          overflow: 'truncate',
          margin: 14,
        },
      },
      series: [
        {
          type: 'bar',
          data: sortedData.map((item) => item.jumlah),
          barMaxWidth: 24,
          itemStyle: {
            color: '#2563eb',
            borderRadius: [0, 7, 7, 0],
          },
          emphasis: {
            itemStyle: {
              color: '#1d4ed8',
            },
          },
        },
      ],
    };
  };

  // Grafik peringkat 10 kabupaten/kota.
  const createRegionalOption = (
    data: { kabupaten: string; total_sekolah: number }[]
  ) => {
    const sortedData = [...data]
      .sort((a, b) => b.total_sekolah - a.total_sekolah)
      .slice(0, 10)
      .reverse();

    return {
      animationDuration: 700,
      tooltip: createTooltip('Jumlah sekolah'),
      grid: {
        left: 190,
        right: 45,
        top: 25,
        bottom: 55,
        containLabel: true,
      },
      xAxis: {
        type: 'value',
        name: 'Jumlah Sekolah',
        nameLocation: 'middle',
        nameGap: 35,
        nameTextStyle: {
          fontSize: 12,
          color: '#64748b',
        },
        splitNumber: 5,
        axisLabel: {
          fontSize: 11,
          color: '#64748b',
          formatter: formatNumber,
          hideOverlap: true,
        },
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: sortedData.map((item) => item.kabupaten),
        axisLabel: {
          fontSize: 12,
          color: '#64748b',
          width: 170,
          overflow: 'truncate',
          margin: 14,
        },
      },
      series: [
        {
          type: 'bar',
          data: sortedData.map((item) => item.total_sekolah),
          barMaxWidth: 30,
          itemStyle: {
            color: '#2563eb',
            borderRadius: [0, 7, 7, 0],
          },
          emphasis: {
            itemStyle: {
              color: '#1d4ed8',
            },
          },
        },
      ],
    };
  };

  // Grafik pie dan donut dengan legend yang dapat membungkus baris.
  const createPieOption = (
    data: { kategori: string; jumlah: number }[],
    donut = false
  ) => ({
    animationDuration: 700,
    tooltip: {
      trigger: 'item' as const,
      confine: true,
      formatter: '{b}: {c} ({d}%)',
    },
    legend: {
      orient: 'horizontal',
      bottom: 2,
      left: 'center',
      width: '95%',
      itemWidth: 14,
      itemHeight: 10,
      itemGap: 12,
      textStyle: {
        fontSize: 10,
        color: '#64748b',
      },
    },
    series: [
      {
        type: 'pie',
        radius: donut ? ['40%', '61%'] : '53%',
        center: ['50%', '43%'],
        avoidLabelOverlap: true,
        minAngle: 2,
        data: data.map((item) => ({
          name: item.kategori,
          value: item.jumlah,
        })),
        label: {
          show: false,
        },
        emphasis: {
          scale: true,
          scaleSize: 8,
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

  // Style kartu visualisasi.
  const chartCard =
    'min-w-0 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm';

  const sourceText = 'mt-3 text-xs text-slate-400';

  return (
    <section className="min-w-0 w-full">
      {/* Judul halaman */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Analysis Dashboard
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Analisis distribusi dan karakteristik sekolah di Indonesia.
        </p>
      </div>

      {/* Empat kartu statistik */}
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
                {stat.value.toLocaleString('id-ID')}
              </p>
            </div>
          );
        })}
      </div>

      {/* 1. Distribusi Jenjang */}
      <div className="mt-8">
        <div className={chartCard}>
          <h3 className="font-semibold text-slate-800">
            Distribusi Berdasarkan Jenjang
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Jumlah sekolah pada setiap jenjang pendidikan.
          </p>

          <ReactECharts
            option={createBarOption(analysis.jenjang)}
            style={{ height: 380, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      {/* 2. Distribusi Bentuk */}
      <div className="mt-5">
        <div className={chartCard}>
          <h3 className="font-semibold text-slate-800">
            Distribusi Berdasarkan Bentuk
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Jumlah sekolah berdasarkan bentuk pendidikan.
            Seluruh kategori ditampilkan berdasarkan jumlah sekolah.
          </p>

          <ReactECharts
            option={createHorizontalBarOption(analysis.bentuk)}
            style={{
              height: Math.max(
                420,
                analysis.bentuk.length * 28 + 100
              ),
              width: '100%',
            }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      {/* 3 dan 4. Distribusi Jenis dan Jalur */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className={chartCard}>
          <h3 className="font-semibold text-slate-800">
            Distribusi Berdasarkan Jenis
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Komposisi jenis pendidikan.
          </p>

          <ReactECharts
            option={createPieOption(analysis.jenis, true)}
            style={{ height: 370, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>

        <div className={chartCard}>
          <h3 className="font-semibold text-slate-800">
            Distribusi Berdasarkan Jalur
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Perbandingan pendidikan formal dan nonformal.
          </p>

          <ReactECharts
            option={createPieOption(analysis.jalur, true)}
            style={{ height: 370, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      {/* 5. Status Sekolah */}
      <div className="mt-5">
        <div className={chartCard}>
          <h3 className="font-semibold text-slate-800">
            Status Sekolah
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Perbandingan sekolah negeri dan swasta.
          </p>

          <ReactECharts
            option={createPieOption(analysis.status)}
            style={{ height: 340, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>
      </div>

      {/* 6. Peringkat Kabupaten/Kota */}
      <div className="mt-5">
        <div className={chartCard}>
          <h3 className="font-semibold text-slate-800">
            Peringkat Kabupaten/Kota
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            10 wilayah dengan jumlah sekolah terbanyak.
          </p>

          <ReactECharts
            option={createRegionalOption(analysis.regional_ranking)}
            style={{ height: 440, width: '100%' }}
            opts={{ renderer: 'canvas' }}
            notMerge
            lazyUpdate
          />

          <p className={sourceText}>Sumber: EDU-MAP API</p>
        </div>
      </div>
    </section>
  );
}

export default Analysis;
