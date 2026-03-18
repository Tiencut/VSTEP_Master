
import React from 'react';
import { Bell, Search, User } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 right-0 left-0 md:left-64 h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between px-8 z-40">
      <div className="relative w-96 hidden lg:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
        <input 
          type="text" 
          placeholder="Tìm chủ đề, từ vựng, bài thi..." 
          className="w-full bg-slate-800 border-none rounded-full py-2 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 text-sm outline-none text-slate-200"
        />
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:bg-slate-800 rounded-full relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900"></span>
        </button>
        <div className="flex items-center gap-3 pl-4 border-l border-slate-800">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-slate-200">Người dùng</p>
            <p className="text-[10px] font-medium text-slate-500 uppercase">Thành viên Premium</p>
          </div>
          <div className="bg-slate-800 p-2 rounded-full text-slate-400 border border-slate-700">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
