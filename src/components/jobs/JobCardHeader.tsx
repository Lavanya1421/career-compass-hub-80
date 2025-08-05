
import { Badge } from '@/components/ui/badge';
import { CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Building, Trophy, Star } from 'lucide-react';
import { GovernmentJobNew } from '@/data/governmentJobsNew';

interface JobCardHeaderProps {
  job: GovernmentJobNew;
}

const JobCardHeader = ({ job }: JobCardHeaderProps) => {
  const getRankIcon = (rank: string) => {
    return rank === 'National' ? 
      <Trophy className="h-4 w-4 text-yellow-600" /> : 
      <Building className="h-4 w-4 text-blue-600" />;
  };

  return (
    <>
      {job.featured && (
        <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
          <Star className="h-3 w-3" />
          Featured
        </div>
      )}
      
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <div className="flex items-center gap-2">
            {getRankIcon(job.rank)}
            <Badge variant="secondary" className="text-xs">
              {job.rank} Level
            </Badge>
            <Badge variant="outline" className="text-xs">
              {job.category}
            </Badge>
          </div>
        </div>
        
        <CardTitle className="text-xl text-gray-900 leading-tight">
          {job.title}
        </CardTitle>
        
        <CardDescription className="text-gray-600 font-medium">
          {job.department}
        </CardDescription>
      </CardHeader>
    </>
  );
};

export default JobCardHeader;
