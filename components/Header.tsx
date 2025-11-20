import React from 'react';
import { Search, Bell, Menu, ChevronDown } from 'lucide-react';

interface HeaderProps {
  toggleSidebar: () => void;
}

const Header: React.FC<HeaderProps> = ({ toggleSidebar }) => {
  return (
    <header className="sticky top-0 z-10 bg-white border-b border-slate-200 shadow-sm px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        
        <div className="flex items-center gap-4">
          {/* Mobile Menu Button */}
          <button 
            onClick={toggleSidebar}
            className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-lg lg:hidden transition-colors"
          >
            <Menu size={24} />
          </button>

          {/* Search Bar */}
          <div className="relative hidden sm:block max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={18} className="text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search projects, clients, or transaction IDs..."
              className="block w-full lg:w-96 pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 focus:bg-white transition-all outline-none placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center gap-3 sm:gap-6">
          <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
            <Bell size={20} />
            <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 border-2 border-white rounded-full"></span>
          </button>

          <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>

          <div className="flex items-center gap-3 cursor-pointer group">
            <img 
              src="https://picsum.photos/100/100" 
              alt="Sirad Travel" 
              className="w-10 h-10 rounded-full border-2 border-white shadow-sm object-cover"
            />
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-slate-700 group-hover:text-brand-600 transition-colors">Sirad Travel</p>
              <p className="text-xs text-slate-500">Administrator</p>
            </div>
            <ChevronDown size={16} className="text-slate-400 hidden md:block group-hover:text-slate-600" />
          </div>
        </div>
      </div>
      
      {/* Mobile Search (visible only on small screens) */}
      <div className="mt-4 sm:hidden relative">
         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={18} className="text-slate-400" />
        </div>
        <input
            type="text"
            placeholder="Search..."
            className="block w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-brand-500 outline-none"
        />
      </div>
    </header>
  );
};

export default Header;