
import { useEffect, useState } from 'react';
import {
  Search,
  Filter,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X,
  School,
  MapPin,
  Building2,
  LoaderCircle,
  Database,
  Eye,
} from 'lucide-react';

import {
  getSchools,
  getSchoolOptions,
  getSchoolDetail,
} from '../services/data-explorer.service';

import type {
  SchoolRecord,
  SchoolOptions,
  SchoolFilters,
  PaginationMeta,
} from '../types/data-explorer.types';

const initialFilters: SchoolFilters = {
  jenjang: '',
  status: '',
  bentuk: '',
  jenis: '',
  jalur: '',
  kabupaten: '',
  kecamatan: '',
  search: '',
  page: 1,
  page_size: 20,
};

const numberFormat = (value: number) =>
  new Intl.NumberFormat('id-ID').format(value);

interface FilterSelectProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: FilterSelectProps) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-semibold text-slate-600">
        {label}
      </label>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      >
        <option value="">Semua {label}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function DataExplorer() {
  const [schools, setSchools] = useState<SchoolRecord[]>([]);
  const [options, setOptions] = useState<SchoolOptions | null>(null);
  const [filters, setFilters] = useState<SchoolFilters>(initialFilters);
  const [searchInput, setSearchInput] = useState('');
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [optionsError, setOptionsError] = useState('');

  const [selectedNpsn, setSelectedNpsn] = useState<string | null>(null);
  const [selectedSchool, setSelectedSchool] = useState<SchoolRecord | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState('');

  // Mengambil pilihan filter dari backend
  useEffect(() => {
    let active = true;

    getSchoolOptions()
      .then((data) => {
        if (active) {
          setOptions(data);
          setOptionsError('');
        }
      })
      .catch(() => {
        if (active) {
          setOptionsError('Gagal mengambil pilihan filter.');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Debounce pencarian
  useEffect(() => {
    const timeout = setTimeout(() => {
      setFilters((previous) => ({
        ...previous,
        search: searchInput.trim(),
        page: 1,
      }));
    }, 400);

    return () => clearTimeout(timeout);
  }, [searchInput]);

  // Mengambil data sekolah berdasarkan filter
  useEffect(() => {
    let active = true;

    setLoading(true);
    setError('');

    getSchools(filters)
      .then((response) => {
        if (!active) return;

        setSchools(response.data);
        setPagination(response.meta);
      })
      .catch((err: unknown) => {
        if (!active) return;

        const message =
          typeof err === 'object' &&
          err !== null &&
          'response' in err
            ? 'Tidak dapat mengambil data sekolah dari server.'
            : 'Terjadi kesalahan saat mengambil data sekolah.';

        setError(message);
        setSchools([]);
        setPagination(null);
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [filters]);

  // Mengambil detail sekolah berdasarkan NPSN
  useEffect(() => {
    if (!selectedNpsn) return;

    let active = true;

    setDetailLoading(true);
    setDetailError('');
    setSelectedSchool(null);

    getSchoolDetail(selectedNpsn)
      .then((data) => {
        if (active) {
          setSelectedSchool(data);
        }
      })
      .catch(() => {
        if (active) {
          setDetailError('Detail sekolah gagal dimuat.');
        }
      })
      .finally(() => {
        if (active) {
          setDetailLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [selectedNpsn]);

  const updateFilter = (
    key: keyof SchoolFilters,
    value: string
  ) => {
    setFilters((previous) => ({
      ...previous,
      [key]: value,
      page: 1,
    }));
  };

  const resetFilters = () => {
    setSearchInput('');
    setFilters(initialFilters);
  };

  const activeFilterCount = [
    filters.jenjang,
    filters.status,
    filters.bentuk,
    filters.jenis,
    filters.jalur,
    filters.kabupaten,
    filters.kecamatan,
  ].filter(Boolean).length;

  const totalData = pagination?.total_data ?? 0;
  const totalPages = pagination?.total_pages ?? 0;

  const startData =
    totalData === 0
      ? 0
      : (filters.page - 1) * filters.page_size + 1;

  const endData = Math.min(
    filters.page * filters.page_size,
    totalData
  );

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-blue-600">
            <Database size={17} />
            <span className="font-semibold">Data Management</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Data Explorer
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Jelajahi dan temukan data satuan pendidikan di seluruh Indonesia.
          </p>
        </div>

        <button
          onClick={resetFilters}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Reset Filter
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Data ditemukan</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {loading ? '...' : numberFormat(totalData)}
              </p>
            </div>
            <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
              <School size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Filter aktif</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {activeFilterCount}
              </p>
            </div>
            <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
              <Filter size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Halaman</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {filters.page} / {Math.max(totalPages, 1)}
              </p>
            </div>
            <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
              <Database size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-3 flex items-center gap-2">
          <Search size={18} className="text-blue-600" />
          <h2 className="font-semibold text-slate-900">
            Pencarian Data
          </h2>
        </div>

        <div className="relative">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Cari nama sekolah, NPSN, kabupaten, kecamatan, atau alamat..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Filter size={18} className="text-blue-600" />
            <h2 className="font-semibold text-slate-900">
              Filter Data
            </h2>
          </div>

          <span className="text-xs text-slate-400">
            {activeFilterCount} filter digunakan
          </span>
        </div>

        {optionsError && (
          <p className="mb-3 text-sm text-red-600">{optionsError}</p>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <FilterSelect
            label="Jenjang"
            value={filters.jenjang}
            options={options?.jenjang ?? []}
            onChange={(value) => updateFilter('jenjang', value)}
          />

          <FilterSelect
            label="Status"
            value={filters.status}
            options={options?.status ?? []}
            onChange={(value) => updateFilter('status', value)}
          />

          <FilterSelect
            label="Bentuk Pendidikan"
            value={filters.bentuk}
            options={options?.bentuk ?? []}
            onChange={(value) => updateFilter('bentuk', value)}
          />

          <FilterSelect
            label="Jenis Pendidikan"
            value={filters.jenis}
            options={options?.jenis ?? []}
            onChange={(value) => updateFilter('jenis', value)}
          />

          <FilterSelect
            label="Jalur Pendidikan"
            value={filters.jalur}
            options={options?.jalur ?? []}
            onChange={(value) => updateFilter('jalur', value)}
          />

          <FilterSelect
            label="Kabupaten/Kota"
            value={filters.kabupaten}
            options={options?.kabupaten ?? []}
            onChange={(value) => {
              setFilters((previous) => ({
                ...previous,
                kabupaten: value,
                kecamatan: '',
                page: 1,
              }));
            }}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="filter-kecamatan"
              className="text-xs font-semibold text-slate-600"
            >
              Kecamatan
            </label>

            <input
              id="filter-kecamatan"
              list="kecamatan-options"
              value={filters.kecamatan}
              onChange={(event) =>
                updateFilter('kecamatan', event.target.value)
              }
              placeholder="Ketik nama kecamatan..."
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />

            <datalist id="kecamatan-options">
              {(options?.kecamatan ?? []).map((item) => (
                <option key={item} value={item} />
              ))}
            </datalist>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Daftar Satuan Pendidikan
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Klik baris sekolah untuk melihat informasi lengkap.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="page-size"
              className="whitespace-nowrap text-xs text-slate-500"
            >
              Baris per halaman
            </label>
            <select
              id="page-size"
              value={filters.page_size}
              onChange={(event) =>
                setFilters((previous) => ({
                  ...previous,
                  page_size: Number(event.target.value),
                  page: 1,
                }))
              }
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              {[10, 20, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </div>

        {error && (
          <div className="m-4 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <p className="font-semibold">{error}</p>
            <button
              onClick={() =>
                setFilters((previous) => ({ ...previous }))
              }
              className="mt-2 font-medium underline"
            >
              Coba lagi
            </button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3">NPSN</th>
                <th className="px-5 py-3">Nama Sekolah</th>
                <th className="px-5 py-3">Jenjang</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Kabupaten/Kota</th>
                <th className="px-5 py-3">Kecamatan</th>
                <th className="px-5 py-3 text-center">Detail</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <LoaderCircle
                      size={28}
                      className="mx-auto animate-spin text-blue-600"
                    />
                    <p className="mt-3 text-sm text-slate-500">
                      Memuat data sekolah...
                    </p>
                  </td>
                </tr>
              ) : error ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-12 text-center text-sm text-slate-400"
                  >
                    Data belum dapat ditampilkan.
                  </td>
                </tr>
              ) : schools.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-5 py-16 text-center">
                    <School
                      size={30}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-medium text-slate-600">
                      Data tidak ditemukan
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Coba ubah kata kunci atau filter pencarian.
                    </p>
                  </td>
                </tr>
              ) : (
                schools.map((school) => (
                  <tr
                    key={school.npsn}
                    onClick={() => setSelectedNpsn(school.npsn)}
                    className="cursor-pointer transition hover:bg-blue-50/50"
                  >
                    <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-600">
                      {school.npsn}
                    </td>

                    <td className="max-w-[280px] px-5 py-4">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {school.nama}
                      </p>
                      <p className="mt-1 truncate text-xs text-slate-400">
                        {school.alamat}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                      {school.jenjang}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          school.status === 'NEGERI'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {school.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                      {school.kabupaten}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                      {school.kecamatan}
                    </td>

                    <td className="px-5 py-4 text-center">
                      <span className="inline-flex rounded-lg p-2 text-blue-600 hover:bg-blue-100">
                        <Eye size={17} />
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col gap-3 border-t border-slate-200 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">
            Menampilkan{' '}
            <span className="font-semibold text-slate-700">
              {numberFormat(startData)}–{numberFormat(endData)}
            </span>{' '}
            dari{' '}
            <span className="font-semibold text-slate-700">
              {numberFormat(totalData)}
            </span>{' '}
            data
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={loading || filters.page <= 1}
              onClick={() =>
                setFilters((previous) => ({
                  ...previous,
                  page: previous.page - 1,
                }))
              }
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Sebelumnya
            </button>

            <span className="px-2 text-xs font-medium text-slate-600">
              {filters.page} / {Math.max(totalPages, 1)}
            </span>

            <button
              disabled={
                loading ||
                totalPages === 0 ||
                filters.page >= totalPages
              }
              onClick={() =>
                setFilters((previous) => ({
                  ...previous,
                  page: previous.page + 1,
                }))
              }
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Berikutnya
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* School Detail Modal */}
      {selectedNpsn && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedNpsn(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="school-detail-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                  Informasi Satuan Pendidikan
                </p>
                <h2
                  id="school-detail-title"
                  className="mt-1 font-bold text-slate-900"
                >
                  Detail Sekolah
                </h2>
              </div>

              <button
                onClick={() => setSelectedNpsn(null)}
                className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100"
                aria-label="Tutup detail"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5">
              {detailLoading ? (
                <div className="py-16 text-center">
                  <LoaderCircle
                    size={30}
                    className="mx-auto animate-spin text-blue-600"
                  />
                  <p className="mt-3 text-sm text-slate-500">
                    Memuat detail sekolah...
                  </p>
                </div>
              ) : detailError ? (
                <p className="py-10 text-center text-sm text-red-600">
                  {detailError}
                </p>
              ) : selectedSchool ? (
                <div className="space-y-5">
                  <div className="rounded-xl bg-blue-50 p-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-white p-3 text-blue-600">
                        <School size={24} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-900">
                          {selectedSchool.nama}
                        </h3>
                        <p className="mt-1 text-sm text-slate-500">
                          NPSN: {selectedSchool.npsn}
                        </p>
                        <span className="mt-2 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-blue-700">
                          {selectedSchool.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-800">
                      Informasi Pendidikan
                    </h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {[
                        ['Jenjang', selectedSchool.jenjang],
                        ['Bentuk Pendidikan', selectedSchool.bentuk],
                        ['Jenis Pendidikan', selectedSchool.jenis],
                        ['Jalur Pendidikan', selectedSchool.jalur],
                        ['Status', selectedSchool.status],
                        ['Pembina', selectedSchool.pembina],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="rounded-lg border border-slate-100 p-3"
                        >
                          <p className="text-xs text-slate-400">{label}</p>
                          <p className="mt-1 text-sm font-medium text-slate-700">
                            {value || '-'}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-3 text-sm font-bold text-slate-800">
                      Lokasi Sekolah
                    </h3>
                    <div className="space-y-3 rounded-xl border border-slate-100 p-4">
                      <div className="flex items-start gap-3">
                        <MapPin
                          size={18}
                          className="mt-0.5 text-blue-600"
                        />
                        <div>
                          <p className="text-xs text-slate-400">Alamat</p>
                          <p className="text-sm font-medium text-slate-700">
                            {selectedSchool.alamat || '-'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Building2
                          size={18}
                          className="mt-0.5 text-blue-600"
                        />
                        <div>
                          <p className="text-xs text-slate-400">
                            Kelurahan / Kecamatan
                          </p>
                          <p className="text-sm font-medium text-slate-700">
                            {selectedSchool.kelurahan || '-'} /{' '}
                            {selectedSchool.kecamatan || '-'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <MapPin
                          size={18}
                          className="mt-0.5 text-blue-600"
                        />
                        <div>
                          <p className="text-xs text-slate-400">
                            Kabupaten/Kota
                          </p>
                          <p className="text-sm font-medium text-slate-700">
                            {selectedSchool.kabupaten || '-'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default DataExplorer;
