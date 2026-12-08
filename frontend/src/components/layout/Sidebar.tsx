
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ChartNoAxesColumn,
  Map,
  Database,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';

const menuItems = [
  {
    title: 'Overview',
    path: '/',
    icon: LayoutDashboard,
  },
  {
    title: 'Analysis',
    path: '/analysis',
    icon: ChartNoAxesColumn,
  },
  {
    title: 'Geographic Analysis',
    path: '/geographic',
    icon: Map,
  },
  {
    title: 'Data Explorer',
    path: '/data',
    icon: Database,
  },
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  const navigation = (
    <nav className="flex-1 space-y-2 px-4 py-6">
      <p className="mb-4 px-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
        Main Menu
      </p>

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            onClick={() => setIsOpen(false)}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-950/30'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`
            }
          >
            <Icon size={19} strokeWidth={1.8} />
            <span>{item.title}</span>
          </NavLink>
        );
      })}
    </nav>
  );

  const branding = (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
        <GraduationCap size={23} className="text-white" />
      </div>

      <div>
        <h1 className="text-xl font-bold tracking-tight text-white">
          EDU<span className="text-blue-400">-MAP</span>
        </h1>
        <p className="mt-0.5 text-[10px] tracking-wide text-slate-400">
          Education Mapping & Analytics
        </p>
      </div>
    </div>
  );

  const footer = (
    <div className="border-t border-slate-800 px-6 py-5">
      <p className="text-xs font-medium text-slate-400">
        EDU-MAP Dashboard
      </p>
      <p className="mt-1 text-[10px] text-slate-600">
        Education Data Intelligence
      </p>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-slate-800 bg-slate-950 text-white md:flex">
        <div className="border-b border-slate-800 px-6 py-6">
          {branding}
        </div>

        {navigation}

        {footer}
      </aside>

      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Buka menu navigasi"
        aria-expanded={isOpen}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-xl shadow-blue-900/30 transition hover:bg-blue-700 active:scale-95 md:hidden"
      >
        <Menu size={24} />
      </button>

      {/* Mobile Overlay */}
      <div
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
          isOpen
            ? 'visible opacity-100'
            : 'invisible pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile Drawer */}
      <aside
        aria-label="Navigasi utama"
        aria-hidden={!isOpen}
        className={`fixed inset-y-0 left-0 z-[60] flex w-72 max-w-[85vw] flex-col border-r border-slate-800 bg-slate-950 text-white shadow-2xl transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-6">
          {branding}

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup menu navigasi"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {navigation}

        {footer}
      </aside>
    </>
  );
}

export default Sidebar;
