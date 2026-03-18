
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION_ITEMS } from '../constants';
import { GraduationCap } from 'lucide-react';

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 border-r border-slate-800 z-50 hidden md:flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-slate-800">
        <div className="bg-indigo-500 p-2 rounded-lg text-white shadow-lg shadow-indigo-500/20">
          <GraduationCap size={24} />
        </div>
        <h1 className="text-xl font-bold text-slate-100 tracking-tight">VSTEP Master</h1>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        {NAVIGATION_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-indigo-500/10 text-indigo-400 font-semibold border border-indigo-500/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
              }`}
            >
              <span className={`${isActive ? 'text-indigo-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
          <p className="text-xs font-medium text-slate-500 mb-2 uppercase tracking-widest">Tiến trình học</p>
          <p className="text-sm text-slate-200 font-semibold mb-3">Lộ trình B2-C1</p>
          <div className="w-full bg-slate-700 rounded-full h-1.5 mb-1">
            <div className="bg-indigo-500 h-1.5 rounded-full" style={{ width: '72%' }}></div>
          </div>
          <p className="text-[10px] text-slate-500">Đã hoàn thành 72% bài học</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
