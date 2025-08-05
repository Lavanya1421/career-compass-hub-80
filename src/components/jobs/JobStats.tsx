
import React from 'react';
import { Users, MapPin, Star, FolderOpen } from 'lucide-react';
import CountUpAnimation from '@/components/CountUpAnimation';

interface JobStatsProps {
  totalJobs: number;
  nationalJobs: number;
  featuredJobs: number;
  totalCategories: number;
}

const JobStats: React.FC<JobStatsProps> = ({
  totalJobs,
  nationalJobs,
  featuredJobs,
  totalCategories
}) => {
  const stats = [
    {
      icon: FolderOpen,
      label: 'Total Jobs',
      value: totalJobs,
      suffix: '+',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100'
    },
    {
      icon: MapPin,
      label: 'National Level',
      value: nationalJobs,
      suffix: '+',
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      icon: Star,
      label: 'Featured Jobs',
      value: featuredJobs,
      suffix: '+',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100'
    },
    {
      icon: Users,
      label: 'Categories',
      value: totalCategories,
      suffix: '+',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100'
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
      {stats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">
                <CountUpAnimation 
                  end={stat.value} 
                  suffix={stat.suffix}
                  duration={2000}
                />
              </div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobStats;
