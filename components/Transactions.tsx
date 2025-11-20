
import React from 'react';
import { Search, Download, Filter, MoreHorizontal, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const Transactions: React.FC = () => {
  const transactions = [
    { id: 'TRX-9821', client: 'Ahmed Mohamed', service: 'Tourist Visa', amount: 450.00, date: 'Oct 20, 2023', status: 'Completed' },
    { id: 'TRX-9822', client: 'Sara Williams', service: 'Student Visa', amount: 1200.00, date: 'Oct 21, 2023', status: 'Processing' },
    { id: 'TRX-9823', client: 'Tech Solutions Ltd', service: 'Business Visa', amount: 5400.00, date: 'Oct 22, 2023', status: 'Pending' },
    { id: 'TRX-9824', client: 'John Doe', service: 'Transit Visa', amount: 120.00, date: 'Oct 23, 2023', status: 'Completed' },
    { id: 'TRX-9825', client: 'Maria Garcia', service: 'Tourist Visa', amount: 450.00, date: 'Oct 24, 2023', status: 'Rejected' },
    { id: 'TRX-9826', client: 'James Smith', service: 'Medical Visa', amount: 350.00, date: 'Oct 25, 2023', status: 'Completed' },
    { id: 'TRX-9827', client: 'Emily Davis', service: 'Tourist Visa', amount: 450.00, date: 'Oct 26, 2023', status: 'Processing' },
    { id: 'TRX-9828', client: 'Robert Wilson', service: 'Business Visa', amount: 800.00, date: 'Oct 27, 2023', status: 'Completed' },
    { id: 'TRX-9829', client: 'Linda Taylor', service: 'Student Visa', amount: 1200.00, date: 'Oct 27, 2023', status: 'Pending' },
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
    <div className="flex flex-col space-y-6 max-w-[1600px] mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Transactions</h1>
          <p className="text-slate-500 text-sm mt-1">View and manage all financial records.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors shadow-sm">
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-sm font-medium mb-1">Total Revenue</p>
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">$24,500.00</h2>
                <span className="flex items-center text-green-600 text-xs bg-green-50 px-2 py-1 rounded-full">
                    <ArrowUpRight size={14} className="mr-1"/> +12%
                </span>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-sm font-medium mb-1">Pending Payments</p>
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">$3,250.00</h2>
                <span className="flex items-center text-orange-600 text-xs bg-orange-50 px-2 py-1 rounded-full">
                    8 Invoices
                </span>
            </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 text-sm font-medium mb-1">Refunds</p>
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-slate-800">$450.00</h2>
                <span className="flex items-center text-red-600 text-xs bg-red-50 px-2 py-1 rounded-full">
                    <ArrowDownRight size={14} className="mr-1"/> -2%
                </span>
            </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="relative w-full sm:w-96">
           <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
           <input 
             type="text" 
             placeholder="Search transactions..." 
             className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
           />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
             <select className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 focus:outline-none text-sm bg-white">
                <option>All Status</option>
                <option>Completed</option>
                <option>Pending</option>
                <option>Rejected</option>
             </select>
             <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-500">
                <Filter size={20} />
             </button>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 font-semibold">Transaction ID</th>
                <th className="px-6 py-4 font-semibold">Client</th>
                <th className="px-6 py-4 font-semibold">Service</th>
                <th className="px-6 py-4 font-semibold">Date</th>
                <th className="px-6 py-4 font-semibold">Amount</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((trx) => (
                <tr key={trx.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{trx.id}</td>
                  <td className="px-6 py-4 text-slate-600">{trx.client}</td>
                  <td className="px-6 py-4 text-slate-600">{trx.service}</td>
                  <td className="px-6 py-4 text-slate-500">{trx.date}</td>
                  <td className="px-6 py-4 font-medium text-slate-900">${trx.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusStyle(trx.status)}`}>
                      {trx.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100">
                        <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 flex justify-center">
            <button className="text-sm text-brand-600 font-medium hover:underline">Load More Transactions</button>
        </div>
      </div>
    </div>
  );
};

export default Transactions;
