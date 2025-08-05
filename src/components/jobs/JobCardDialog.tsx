
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  Building, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Users, 
  GraduationCap, 
  ExternalLink,
  Clock,
  Trophy
} from 'lucide-react';
import { GovernmentJobNew } from '@/data/governmentJobsNew';

interface JobCardDialogProps {
  job: GovernmentJobNew;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const JobCardDialog = ({ job, isOpen, onOpenChange }: JobCardDialogProps) => {
  const getRankIcon = (rank: string) => {
    return rank === 'National' ? 
      <Trophy className="h-5 w-5 text-yellow-600" /> : 
      <Building className="h-5 w-5 text-blue-600" />;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl text-blue-700 flex items-center gap-2">
            {getRankIcon(job.rank)}
            {job.title}
          </DialogTitle>
          <DialogDescription className="text-lg text-gray-600">
            {job.department} • {job.category}
          </DialogDescription>
        </DialogHeader>
        
        <ScrollArea className="max-h-[70vh] pr-4">
          <div className="space-y-6">
            {/* Quick Info Grid */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-sm text-gray-600">{job.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-5 w-5 text-green-500" />
                  <div>
                    <p className="font-semibold">Eligibility</p>
                    <p className="text-sm text-gray-600">{job.eligibility}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="font-semibold">Age Limit</p>
                    <p className="text-sm text-gray-600">{job.age_limit}</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="font-semibold">Salary Range</p>
                    <p className="text-sm font-semibold text-green-700">{job.salary_range}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-purple-500" />
                  <div>
                    <p className="font-semibold">Total Posts</p>
                    <p className="text-sm text-gray-600">{job.total_posts}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-red-500" />
                  <div>
                    <p className="font-semibold">Exam Date</p>
                    <p className="text-sm text-gray-600">{job.exam_dates}</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Important Dates */}
            <div>
              <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-blue-600" />
                Important Dates
              </h3>
              <div className="grid md:grid-cols-2 gap-3">
                <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                  <p className="font-medium text-green-700">Application Start</p>
                  <p className="text-sm text-green-600">{formatDate(job.application_dates.start)}</p>
                </div>
                <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                  <p className="font-medium text-red-700">Application End</p>
                  <p className="text-sm text-red-600">{formatDate(job.application_dates.end)}</p>
                </div>
              </div>
            </div>

            <Separator />

            {/* Complete Guide */}
            <div>
              <h3 className="font-semibold text-lg mb-3">Complete Application & Selection Guide</h3>
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                  {job.description}
                </p>
              </div>
            </div>

            <Separator />

            {/* All Tags */}
            <div>
              <h3 className="font-semibold text-lg mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {job.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary">
                    {tag.replace('_', ' ')}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </ScrollArea>

        <div className="flex gap-2 pt-4 border-t">
          <Button asChild className="flex-1">
            <a href={job.link} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Apply Now
            </a>
          </Button>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JobCardDialog;
