
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardStats from './components/DashboardStats';
import ProjectAnalytics from './components/ProjectAnalytics';
import RecentTransactions from './components/RecentTransactions';
import Storing from './components/Storing';
import ViewingDocuments from './components/ViewingDocuments';
import Registering from './components/Registering';
import Transactions from './components/Transactions';
import Reports from './components/Reports';

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('Dashboard');

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Dashboard Content Component to keep switch statement clean
  const DashboardHome = () => (
    <div className="flex flex-col space-y-6 max-w-[1600px] mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard Overview</h1>
          <p className="text-slate-500 text-sm mt-1">Welcome back, Sirad Travel and Tourism</p>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-xs font-medium px-2.5 py-1 rounded bg-green-100 text-green-700 border border-green-200">
              System Online
           </span>
           <span className="text-xs text-slate-400">Last updated: Just now</span>
        </div>
      </div>

      {/* Stat Cards */}
      <DashboardStats />

      {/* Analytics & Content Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Chart */}
        <div className="lg:col-span-2">
          <ProjectAnalytics />
        </div>
        
        {/* Right Column: Quick Actions / Breakdown */}
        <div className="lg:col-span-1 flex flex-col gap-6">
           <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
              <h3 className="font-semibold text-slate-800 mb-4">Project Distribution</h3>
              <div className="space-y-4">
                  <div className="group">
                      <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">Corporate Visas</span>
                          <span className="font-medium text-slate-900">45%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="bg-brand-600 h-2 rounded-full w-[45%] group-hover:bg-brand-500 transition-colors"></div>
                      </div>
                  </div>
                  <div className="group">
                      <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">Tourist Visas</span>
                          <span className="font-medium text-slate-900">30%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="bg-teal-500 h-2 rounded-full w-[30%] group-hover:bg-teal-400 transition-colors"></div>
                      </div>
                  </div>
                  <div className="group">
                      <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">Student Visas</span>
                          <span className="font-medium text-slate-900">15%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="bg-indigo-500 h-2 rounded-full w-[15%] group-hover:bg-indigo-400 transition-colors"></div>
                      </div>
                  </div>
                   <div className="group">
                      <div className="flex justify-between text-sm mb-1">
                          <span className="text-slate-600">Transit/Other</span>
                          <span className="font-medium text-slate-900">10%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                          <div className="bg-orange-400 h-2 rounded-full w-[10%] group-hover:bg-orange-300 transition-colors"></div>
                      </div>
                  </div>
              </div>
              
              <div className="mt-8 bg-brand-50 p-4 rounded-lg border border-brand-100">
                  <h4 className="text-brand-800 font-medium text-sm mb-1">Need Help?</h4>
                  <p className="text-brand-600 text-xs mb-3">Contact support for assistance with complex visa applications.</p>
                  <button className="text-xs bg-brand-600 hover:bg-brand-700 text-white px-3 py-1.5 rounded shadow-sm transition-colors">
                      Contact Support
                  </button>
              </div>
           </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <RecentTransactions />
    </div>
  );

  const renderContent = () => {
    switch (currentPage) {
      case 'Dashboard': return <DashboardHome />;
      case 'Storing': return <Storing />;
      case 'Viewing Documents': return <ViewingDocuments />;
      case 'Registering': return <Registering />;
      case 'Transactions': return <Transactions />;
      case 'Reports': return <Reports />;
      default: return <DashboardHome />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Sidebar Navigation */}
      <Sidebar 
        isOpen={sidebarOpen} 
        setIsOpen={setSidebarOpen} 
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

      {/* Main Content Area */}
      <div className="relative flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        <Header toggleSidebar={toggleSidebar} />

        <main className="w-full grow p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;
