
import { Outlet, useLocation } from 'react-router-dom';
import { ChevronRight, MapPin } from 'lucide-react';
import Sidebar from './Sidebar';

const pageInfo: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Overview',
    description: 'Ringkasan data pendidikan Indonesia',
  },
  '/analysis': {
    title: 'Analysis',
    description: 'Analisis dan eksplorasi statistik pendidikan',
  },
  '/geographic': {
    title: 'Geographic Analysis',
    description: 'Distribusi dan pemetaan data pendidikan',
  },
  '/data': {
    title: 'Data Explorer',
    description: 'Eksplorasi dataset satuan pendidikan',
  },
};

function DashboardLayout() {
  const location = useLocation();
  const currentPage = pageInfo[location.pathname] ?? {
    title: 'EDU-MAP',
    description: 'Education Mapping & Analytics Platform',
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
          <div className="flex min-h-[76px] flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8 lg:px-10">
            <div className="min-w-0">
              <div className="mb-1 flex items-center gap-2 text-xs text-slate-400">
                <span>EDU-MAP</span>
                <ChevronRight size={13} />
                <span className="font-medium text-blue-600">
                  {currentPage.title}
                </span>
              </div>

              <h2 className="truncate text-lg font-bold tracking-tight text-slate-900 md:text-xl">
                {currentPage.title}
              </h2>

              <p className="mt-0.5 text-xs text-slate-500 md:text-sm">
                {currentPage.description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <MapPin size={15} className="text-blue-600" />
              <span className="text-xs font-semibold text-slate-600">
                Indonesia
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto w-full min-w-0 max-w-[1600px] p-4 sm:p-6 lg:p-8 xl:p-10">
          <Outlet />
        </div>

        <footer className="border-t border-slate-200 bg-white px-5 py-5 md:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-2 text-xs text-slate-400 sm:flex-row">
            <p>
              EDU-MAP — Education Mapping & Analytics
            </p>
            <p>
              Platform Analisis Data Pendidikan Indonesia
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default DashboardLayout;
