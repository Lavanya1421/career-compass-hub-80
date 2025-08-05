
import React from 'react';
import { Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import JobStats from './JobStats';

interface JobsHeaderProps {
  totalJobs: number;
  nationalJobs: number;
  featuredJobs: number;
  totalCategories: number;
  onOpenJobAlerts: () => void;
}

const JobsHeader: React.FC<JobsHeaderProps> = ({
  totalJobs,
  nationalJobs,
  featuredJobs,
  totalCategories,
  onOpenJobAlerts
}) => {
  return (
    <div className="bg-white/80 backdrop-blur-md border-b border-blue-100">
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              InnoTechAdhitha Jobs Hub
            </h1>
            <p className="text-gray-600 text-lg">30+ Latest Government Job Opportunities with Complete Guidance</p>
          </div>
          <Button 
            onClick={onOpenJobAlerts}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg"
          >
            <Bell className="h-4 w-4 mr-2" />
            🔔 Get Job Alerts
          </Button>
        </div>
        
        <JobStats 
          totalJobs={totalJobs}
          nationalJobs={nationalJobs}
          featuredJobs={featuredJobs}
          totalCategories={totalCategories}
        />
      </div>
    </div>
  );
};

export default JobsHeader;
