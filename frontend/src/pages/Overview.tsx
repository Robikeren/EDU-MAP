
import { useEffect, useState } from 'react';
import {
  School,
  Building2,
  GraduationCap,
  MapPinned,
  LoaderCircle,
} from 'lucide-react';

import { getOverview } from '../services/overview.service';
import type { OverviewData } from '../types/overview.types';

function Overview() {
  const [overview, setOverview] = useState<OverviewData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await getOverview();

        if (response.success) {
          setOverview(response.data);
        } else {
          setError('Data overview gagal dimuat.');
        }
      } catch {
        setError('Tidak dapat terhubung ke server backend.');
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, []);

  const stats = [
    {
      title: 'Total Sekolah',
      value: overview?.summary.total_sekolah,
      icon: School,
    },
    {
      title: 'Sekolah Negeri',
      value: overview?.summary.sekolah_negeri,
      icon: Building2,
    },
    {
      title: 'Sekolah Swasta',
      value: overview?.summary.sekolah_swasta,
      icon: GraduationCap,
    },
    {
      title: 'Total Provinsi',
      value: overview?.summary.total_provinsi,
      icon: MapPinned,
    },
  ];

  return (
    <section>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          Selamat Datang di EDU-MAP
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          Pantau dan eksplorasi persebaran serta kondisi pendidikan
          di Indonesia melalui visualisasi data.
        </p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-3 py-20 text-slate-500">
          <LoaderCircle className="animate-spin" size={22} />
          Memuat data dari server...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
          {error}
        </div>
      ) : overview ? (
        <>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <Icon size={21} />
                    </div>
                  </div>

                  <p className="mt-5 text-3xl font-bold text-slate-900">
                    {stat.value?.toLocaleString('id-ID') ?? '-'}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-800">
                Distribusi Sekolah Berdasarkan Jenjang
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Jumlah sekolah pada setiap kelompok jenjang pendidikan.
              </p>

              <div className="mt-6 space-y-4">
                {overview.distributions.jenjang.map((item) => {
                  const percentage =
                    (item.jumlah / overview.summary.total_sekolah) * 100;

                  return (
                    <div key={item.kategori}>
                      <div className="mb-2 flex justify-between gap-3 text-sm">
                        <span className="text-slate-600">
                          {item.kategori}
                        </span>
                        <span className="font-semibold text-slate-800">
                          {item.jumlah.toLocaleString('id-ID')}
                        </span>
                      </div>

                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-xs text-slate-400">
                Sumber: EDU-MAP API
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-slate-800">
                Komposisi Sekolah
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Perbandingan jumlah sekolah negeri dan swasta.
              </p>

              <div className="mt-8 space-y-6">
                {overview.distributions.status.map((item) => {
                  const percentage =
                    (item.jumlah / overview.summary.total_sekolah) * 100;

                  return (
                    <div key={item.kategori}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-medium text-slate-700">
                          {item.kategori}
                        </span>
                        <span className="text-slate-600">
                          {item.jumlah.toLocaleString('id-ID')} ({percentage.toFixed(1)}%)
                        </span>
                      </div>

                      <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${
                            item.kategori === 'NEGERI'
                              ? 'bg-blue-600'
                              : 'bg-cyan-500'
                          }`}
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-8 text-xs text-slate-400">
                Sumber: EDU-MAP API
              </p>
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}

export default Overview;
