import React from 'react';
import { MoreHorizontal, FileText } from 'lucide-react';

const RecentTransactions: React.FC = () => {
  const transactions = [
    { id: 'TRX-9821', client: 'Ahmed Mohamed', type: 'Tourist Visa', amount: '$450.00', date: '20 Oct 2023', status: 'Completed' },
    { id: 'TRX-9822', client: 'Sara Williams', type: 'Student Visa', amount: '$1,200.00', date: '21 Oct 2023', status: 'Processing' },
    { id: 'TRX-9823', client: 'Tech Solutions Ltd', type: 'Business Visa (Group)', amount: '$5,400.00', date: '22 Oct 2023', status: 'Pending' },
    { id: 'TRX-9824', client: 'John Doe', type: 'Transit Visa', amount: '$120.00', date: '23 Oct 2023', status: 'Completed' },
    { id: 'TRX-9825', client: 'Maria Garcia', type: 'Tourist Visa', amount: '$450.00', date: '24 Oct 2023', status: 'Rejected' },
  ];

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-50 text-green-700 border-green-100';
      case 'Processing': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Pending': return 'bg-orange-50 text-orange-700 border-orange-100';
      case 'Rejected': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-gray-50 text-gray-700 border-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h3 className="font-bold text-slate-800">Recent Applications & Transactions</h3>
        <button className="text-brand-600 text-sm font-medium hover:underline">View All</button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-slate-500 uppercase bg-slate-50/50">
            <tr>
              <th className="px-6 py-4 font-semibold">Transaction ID</th>
              <th className="px-6 py-4 font-semibold">Client Name</th>
              <th className="px-6 py-4 font-semibold">Service Type</th>
              <th className="px-6 py-4 font-semibold">Amount</th>
              <th className="px-6 py-4 font-semibold">Date</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {transactions.map((trx) => (
              <tr key={trx.id} className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-2">
                  <FileText size={16} className="text-slate-400" />
                  {trx.id}
                </td>
                <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs">
                            {trx.client.charAt(0)}
                        </div>
                        {trx.client}
                    </div>
                </td>
                <td className="px-6 py-4 text-slate-600">{trx.type}</td>
                <td className="px-6 py-4 font-medium text-slate-900">{trx.amount}</td>
                <td className="px-6 py-4 text-slate-500">{trx.date}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyle(trx.status)}`}>
                    {trx.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-1.5 rounded hover:bg-slate-200 text-slate-400 hover:text-slate-600 transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentTransactions;