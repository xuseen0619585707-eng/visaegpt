import React from 'react';
import { Briefcase, CheckCircle, Clock, Loader2, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const DashboardStats: React.FC = () => {
  const stats = [
    {
      label: 'Total Projects',
      value: '24',
      change: '+12%',
      trend: 'up',
      icon: Briefcase,
      color: 'bg-blue-500',
      lightColor: 'bg-blue-50 text-blue-600',
      description: 'Increased from last month'
    },
    {
      label: 'Ended Projects',
      value: '10',
      change: '+5%',
      trend: 'up',
      icon: CheckCircle,
      color: 'bg-green-500',
      lightColor: 'bg-green-50 text-green-600',
      description: 'Successfully completed'
    },
    {
      label: 'Running Projects',
      value: '12',
      change: '+8%',
      trend: 'up',
      icon: Loader2,
      color: 'bg-purple-500',
      lightColor: 'bg-purple-50 text-purple-600',
      description: 'Currently active'
    },
    {
      label: 'Pending Review',
      value: '2',
      change: '-1%',
      trend: 'down',
      icon: Clock,
      color: 'bg-orange-500',
      lightColor: 'bg-orange-50 text-orange-600',
      description: 'Awaiting approval'
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className={`p-3 rounded-xl ${stat.lightColor}`}>
              <stat.icon size={22} />
            </div>
            <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
              stat.trend === 'up' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
            }`}>
              {stat.trend === 'up' ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
              {stat.change}
            </div>
          </div>
          
          <div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">{stat.label}</h3>
            <div className="flex items-end gap-2">
               <h2 className="text-3xl font-bold text-slate-800 group-hover:text-brand-600 transition-colors">
                  {stat.value}
                </h2>
            </div>
            <p className="text-xs text-slate-400 mt-2">{stat.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;