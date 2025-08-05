
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CardContent } from '@/components/ui/card';
import { 
  MapPin, 
  DollarSign, 
  Users, 
  GraduationCap, 
  ExternalLink,
  Clock,
  Bell
} from 'lucide-react';
import { GovernmentJobNew } from '@/data/governmentJobsNew';
import { useToast } from '@/hooks/use-toast';

interface JobCardContentProps {
  job: GovernmentJobNew;
  onViewDetails: () => void;
  onNotifyMe?: () => void;
}

const JobCardContent = ({ job, onViewDetails, onNotifyMe }: JobCardContentProps) => {
  const { toast } = useToast();

  const getSalaryColor = (salary: string) => {
    const amount = parseInt(salary.replace(/[₹,\-]/g, '').split(' ')[0]);
    if (amount >= 50000) return 'bg-green-100 text-green-800 border-green-300';
    if (amount >= 30000) return 'bg-blue-100 text-blue-800 border-blue-300';
    if (amount >= 20000) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    return 'bg-gray-100 text-gray-800 border-gray-300';
  };

  const formatNotificationDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const month = date.toLocaleDateString('en-US', { month: 'long' });
      return `Every Year ${month} (Expected)`;
    } catch (error) {
      return 'Every Year (Expected)';
    }
  };

  const handleNotifyMe = () => {
    if (onNotifyMe) {
      onNotifyMe();
    } else {
      // Fallback: show a toast message
      toast({
        title: "Set up job alerts",
        description: "Use the 'Get Job Alerts' button to set up notifications for this category.",
        variant: "default",
      });
    }
  };

  return (
    <CardContent className="space-y-4">
      {/* Key Info Grid */}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center text-gray-600">
          <MapPin className="h-4 w-4 mr-2 text-blue-500" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <GraduationCap className="h-4 w-4 mr-2 text-green-500" />
          <span className="truncate">{job.eligibility}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <Clock className="h-4 w-4 mr-2 text-orange-500" />
          <span>{job.age_limit}</span>
        </div>
        <div className="flex items-center text-gray-600">
          <Users className="h-4 w-4 mr-2 text-purple-500" />
          <span>{job.total_posts} Posts</span>
        </div>
      </div>

      {/* Salary Badge */}
      <div className="flex items-center gap-2">
        <DollarSign className="h-4 w-4 text-green-600" />
        <Badge className={`${getSalaryColor(job.salary_range)} border font-semibold`}>
          {job.salary_range}
        </Badge>
      </div>

      {/* Notification Release Date */}
      <div className="flex items-center gap-2 p-2 bg-blue-50 rounded-lg border border-blue-200">
        <Bell className="h-4 w-4 text-blue-600" />
        <span className="text-sm font-medium text-blue-700">
          Notification releases {formatNotificationDate(job.application_dates.end)}
        </span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1">
        {job.tags.slice(0, 4).map((tag, index) => (
          <Badge key={index} variant="secondary" className="text-xs">
            {tag.replace('_', ' ')}
          </Badge>
        ))}
        {job.tags.length > 4 && (
          <Badge variant="outline" className="text-xs">
            +{job.tags.length - 4} more
          </Badge>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-2">
        <Button variant="default" className="flex-1" onClick={onViewDetails}>
          View Details
        </Button>
        
        <Button 
          variant="outline" 
          size="sm" 
          onClick={handleNotifyMe}
          className="px-3"
        >
          <Bell className="h-4 w-4 mr-1" />
          🔔 Notify Me
        </Button>
        
        <Button variant="outline" size="sm" asChild>
          <a href={job.link} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>
    </CardContent>
  );
};

export default JobCardContent;
