
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PrivateJob } from '@/data/privateJobs';
import { Building, DollarSign, TrendingUp, Users, Star } from 'lucide-react';

interface PrivateJobCardProps {
  job: PrivateJob;
  onViewDetails: (job: PrivateJob) => void;
}

const PrivateJobCard = ({ job, onViewDetails }: PrivateJobCardProps) => {
  const getDemandColor = (level: string) => {
    switch (level) {
      case 'High': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Low': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow h-full">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="bg-blue-100 text-blue-700">
              Rank #{job.rank}
            </Badge>
            <Badge variant="outline">{job.category}</Badge>
            <Badge className={getDemandColor(job.market_demand.demand_level)}>
              {job.market_demand.demand_level} Demand
            </Badge>
          </div>
        </div>
        <CardTitle className="text-xl text-blue-700 mb-1">{job.job_title}</CardTitle>
        <CardDescription className="text-gray-600">{job.company_type}</CardDescription>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          <p className="text-sm text-gray-600 line-clamp-2">{job.job_description}</p>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center text-gray-600">
              <DollarSign className="h-4 w-4 mr-2" />
              <span>{job.salary_range}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Users className="h-4 w-4 mr-2" />
              <span>{job.experience_level}</span>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">Top Skills Required</h4>
            <div className="flex flex-wrap gap-1">
              {job.skills_required.slice(0, 3).map((skill, index) => (
                <Badge key={index} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {job.skills_required.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{job.skills_required.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-gray-700 mb-2">Top Hiring Companies</h4>
            <div className="flex flex-wrap gap-1">
              {job.application_process.hiring_companies.slice(0, 3).map((company, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {company}
                </Badge>
              ))}
              {job.application_process.hiring_companies.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{job.application_process.hiring_companies.length - 3} more
                </Badge>
              )}
            </div>
          </div>

          <div className="pt-2">
            <Button onClick={() => onViewDetails(job)} className="w-full">
              View Full Details
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PrivateJobCard;
