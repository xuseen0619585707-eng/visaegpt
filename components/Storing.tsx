
import React from 'react';
import { HardDrive, Folder, File, Upload, MoreVertical, Clock } from 'lucide-react';

const Storing: React.FC = () => {
  return (
    <div className="flex flex-col space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Storing & Archiving</h1>
          <p className="text-slate-500 text-sm mt-1">Manage your digital assets and visa documentation.</p>
        </div>
        <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors shadow-sm">
          <Upload size={18} />
          Upload Files
        </button>
      </div>

      {/* Storage Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
              <HardDrive size={24} />
            </div>
            <div>
              <h3 className="text-sm font-medium text-slate-500">Total Storage</h3>
              <p className="text-2xl font-bold text-slate-800">128 GB</p>
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full w-[65%]"></div>
          </div>
          <p className="text-xs text-slate-400 mt-2">65% Used</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-lg">
              <File size={24} />
            </div>
            <div>
              <h3 className="text-sm font-medium text-slate-500">Documents</h3>
              <p className="text-2xl font-bold text-slate-800">14,203</p>
            </div>
          </div>
          <p className="text-xs text-green-600 bg-green-50 inline-block px-2 py-1 rounded">+120 this week</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-lg">
              <Folder size={24} />
            </div>
            <div>
              <h3 className="text-sm font-medium text-slate-500">Archives</h3>
              <p className="text-2xl font-bold text-slate-800">24 Projects</p>
            </div>
          </div>
           <p className="text-xs text-slate-500">Last archived: 2 days ago</p>
        </div>
      </div>

      {/* Recent Files */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800">Recent Uploads</h3>
          <button className="text-sm text-brand-600 font-medium hover:text-brand-700">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50">
              <tr>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Size</th>
                <th className="px-6 py-4 font-semibold">Type</th>
                <th className="px-6 py-4 font-semibold">Uploaded By</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Passport_Copy_Ahmed.pdf', size: '2.4 MB', type: 'PDF', user: 'Admin', date: 'Just now' },
                { name: 'Visa_Application_Form_v2.docx', size: '1.1 MB', type: 'DOCX', user: 'Sarah J.', date: '2 hours ago' },
                { name: 'Client_Photo_992.jpg', size: '4.5 MB', type: 'Image', user: 'Admin', date: 'Yesterday' },
                { name: 'Financial_Report_Q3.xlsx', size: '850 KB', type: 'Excel', user: 'Finance', date: 'Yesterday' },
                { name: 'Contract_Travel_Services.pdf', size: '3.2 MB', type: 'PDF', user: 'Legal', date: '3 days ago' },
              ].map((file, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 font-medium text-slate-800 flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded text-slate-500">
                      <File size={16} />
                    </div>
                    {file.name}
                  </td>
                  <td className="px-6 py-4 text-slate-500">{file.size}</td>
                  <td className="px-6 py-4 text-slate-500">
                    <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-medium">{file.type}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-500">{file.user}</td>
                  <td className="px-6 py-4 text-slate-500 flex items-center gap-2">
                    <Clock size={14} /> {file.date}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600">
                      <MoreVertical size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Storing;
