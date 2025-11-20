
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Download, Calendar } from 'lucide-react';

const Reports: React.FC = () => {
  const monthlyData = [
    { name: 'Jan', revenue: 4000, applications: 24 },
    { name: 'Feb', revenue: 3000, applications: 18 },
    { name: 'Mar', revenue: 2000, applications: 12 },
    { name: 'Apr', revenue: 2780, applications: 20 },
    { name: 'May', revenue: 1890, applications: 15 },
    { name: 'Jun', revenue: 2390, applications: 19 },
    { name: 'Jul', revenue: 3490, applications: 25 },
  ];

  const visaTypeData = [
    { name: 'Tourist', value: 400 },
    { name: 'Business', value: 300 },
    { name: 'Student', value: 300 },
    { name: 'Transit', value: 200 },
  ];

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];

  return (
    <div className="flex flex-col space-y-6 max-w-[1600px] mx-auto">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reports & Analytics</h1>
          <p className="text-slate-500 text-sm mt-1">Deep dive into your business performance.</p>
        </div>
        <div className="flex gap-3">
            <button className="flex items-center gap-2 px-3 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 bg-white hover:bg-slate-50">
                <Calendar size={16} />
                Last 6 Months
            </button>
            <button className="flex items-center gap-2 px-3 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">
                <Download size={16} />
                Export PDF
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-[400px]">
            <h3 className="font-bold text-slate-800 mb-6">Revenue Overview</h3>
            <ResponsiveContainer width="100%" height="85%">
                <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{fill: '#f8fafc'}}
                    />
                    <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>

        {/* Visa Types Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-[400px]">
            <h3 className="font-bold text-slate-800 mb-6">Applications by Visa Type</h3>
            <ResponsiveContainer width="100%" height="85%">
                <PieChart>
                    <Pie
                        data={visaTypeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        fill="#8884d8"
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {visaTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 text-sm">
                {visaTypeData.map((entry, index) => (
                    <div key={index} className="flex items-center gap-1">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                        <span className="text-slate-600">{entry.name}</span>
                    </div>
                ))}
            </div>
        </div>

        {/* Applications Trend */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-[400px] lg:col-span-2">
            <h3 className="font-bold text-slate-800 mb-6">Application Volume Trend</h3>
            <ResponsiveContainer width="100%" height="85%">
                <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                    <Tooltip 
                         contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line type="monotone" dataKey="applications" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 6}} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;
