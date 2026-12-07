
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Sidebar />

      <main className="min-h-screen min-w-0 md:ml-64">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-6 py-5 md:px-10">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              EDU-MAP Dashboard
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Education Mapping & Analytics Platform
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            Indonesia
          </div>
        </header>

        {/* Konten Halaman */}
        <div className="min-w-0 p-5 md:p-8 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default DashboardLayout;
