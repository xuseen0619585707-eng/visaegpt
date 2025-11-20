
import React from 'react';
import { FileText, Image as ImageIcon, Search, Filter, MoreHorizontal, Download } from 'lucide-react';

const ViewingDocuments: React.FC = () => {
  const documents = [
    { id: 1, title: 'Application #99201', type: 'PDF', size: '1.2 MB', date: 'Oct 24, 2023' },
    { id: 2, title: 'Passport Scan - John', type: 'IMG', size: '3.4 MB', date: 'Oct 23, 2023' },
    { id: 3, title: 'Visa Approval Letter', type: 'PDF', size: '0.8 MB', date: 'Oct 22, 2023' },
    { id: 4, title: 'Travel Itinerary', type: 'PDF', size: '1.5 MB', date: 'Oct 20, 2023' },
    { id: 5, title: 'Bank Statement', type: 'PDF', size: '2.1 MB', date: 'Oct 19, 2023' },
    { id: 6, title: 'Insurance Policy', type: 'PDF', size: '1.1 MB', date: 'Oct 18, 2023' },
    { id: 7, title: 'Hotel Booking', type: 'PDF', size: '0.5 MB', date: 'Oct 18, 2023' },
    { id: 8, title: 'Flight Ticket', type: 'PDF', size: '0.9 MB', date: 'Oct 15, 2023' },
  ];

  return (
    <div className="flex flex-col space-y-6 max-w-[1600px] mx-auto">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Viewing Documents</h1>
          <p className="text-slate-500 text-sm mt-1">Browse and manage all applicant documents.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
           <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search documents..." 
                className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 w-full sm:w-64"
              />
           </div>
           <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600 transition-colors">
              <Filter size={18} />
              <span>Filter</span>
           </button>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {documents.map((doc) => (
          <div key={doc.id} className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-lg ${doc.type === 'PDF' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                 {doc.type === 'PDF' ? <FileText size={24} /> : <ImageIcon size={24} />}
              </div>
              <button className="text-slate-300 hover:text-slate-600">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <h3 className="font-semibold text-slate-800 mb-1 truncate">{doc.title}</h3>
            <div className="flex justify-between items-center text-xs text-slate-500 mt-2">
              <span>{doc.size}</span>
              <span>{doc.date}</span>
            </div>
            
            {/* Hover Overlay Action */}
            <div className="mt-4 pt-4 border-t border-slate-50 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity">
               <span className="text-xs font-medium text-slate-400 uppercase">{doc.type}</span>
               <button className="text-brand-600 hover:bg-brand-50 p-1.5 rounded-md transition-colors">
                 <Download size={18} />
               </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewingDocuments;
