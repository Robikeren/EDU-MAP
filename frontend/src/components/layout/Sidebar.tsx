
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ChartNoAxesColumn,
  Map,
  Database,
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
  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col bg-slate-950 text-white md:flex">
      {/* Logo */}
      <div className="border-b border-slate-800 px-6 py-7">
        <h1 className="text-2xl font-bold tracking-wide">
          EDU<span className="text-blue-400">-MAP</span>
        </h1>

        <p className="mt-1 text-xs text-slate-400">
          Education Mapping & Analytics
        </p>
      </div>

      {/* Menu Navigasi */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`
              }
            >
              <Icon size={19} />
              {item.title}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-800 px-6 py-5">
        <p className="text-xs text-slate-500">
          EDU-MAP Dashboard v1.0
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
