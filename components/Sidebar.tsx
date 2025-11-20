
import React from 'react';
import { 
  LayoutDashboard, 
  Database, 
  FileText, 
  UserPlus, 
  CreditCard, 
  BarChart3, 
  X,
  LogOut,
  Plane
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, setIsOpen, currentPage, setCurrentPage }) => {
  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Database, label: 'Storing' },
    { icon: FileText, label: 'Viewing Documents' },
    { icon: UserPlus, label: 'Registering' },
    { icon: CreditCard, label: 'Transactions' },
    { icon: BarChart3, label: 'Reports' },
  ];

  const handleNavigation = (label: string) => {
    setCurrentPage(label);
    // On mobile, close sidebar after clicking
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 z-20 transition-opacity bg-slate-900 bg-opacity-50 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Sidebar Container */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-auto flex flex-col shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavigation('Dashboard')}>
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center">
                <Plane className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Visa Egypt</span>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {menuItems.map((item, index) => {
            const isActive = currentPage === item.label;
            return (
              <button
                key={index}
                onClick={() => handleNavigation(item.label)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/20' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-white' : 'text-slate-400 group-hover:text-white'} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800">
            <div className="bg-slate-800 rounded-xl p-4 mb-4">
                <p className="text-xs text-slate-400 mb-2">Storage Used</p>
                <div className="w-full bg-slate-700 rounded-full h-1.5 mb-2">
                    <div className="bg-brand-500 h-1.5 rounded-full w-[75%]"></div>
                </div>
                <p className="text-xs font-medium text-white">7.5 GB / 10 GB</p>
            </div>
          <button
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-slate-800 transition-colors"
          >
            <LogOut size={20} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
