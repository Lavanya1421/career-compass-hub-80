
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { GovernmentJobNew } from '@/data/governmentJobsNew';
import { useToast } from '@/hooks/use-toast';
import JobCardHeader from '@/components/jobs/JobCardHeader';
import JobCardContent from '@/components/jobs/JobCardContent';
import JobCardDialog from '@/components/jobs/JobCardDialog';

interface GovernmentJobCardProps {
  job: GovernmentJobNew;
}

const GovernmentJobCard = ({ job }: GovernmentJobCardProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const { toast } = useToast();

  const handleNotifyMe = () => {
    // Store job alert preference
    const alertData = {
      jobId: job.id,
      jobTitle: job.title,
      department: job.department,
      notificationDate: job.application_dates.end,
      createdAt: new Date().toISOString()
    };

    // Get existing alerts or create new array
    const existingAlerts = JSON.parse(localStorage.getItem('individualJobAlerts') || '[]');
    
    // Check if already exists
    const alreadyExists = existingAlerts.some((alert: any) => alert.jobId === job.id);
    
    if (alreadyExists) {
      toast({
        title: "Already subscribed",
        description: "You're already getting alerts for this job.",
      });
      return;
    }

    // Add new alert
    existingAlerts.push(alertData);
    localStorage.setItem('individualJobAlerts', JSON.stringify(existingAlerts));

    toast({
      title: "🔔 Alert Set!",
      description: `We'll notify you about ${job.title} updates.`,
    });
  };

  return (
    <>
      <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500 relative">
        <JobCardHeader job={job} />
        <JobCardContent 
          job={job} 
          onViewDetails={() => setIsOpen(true)}
          onNotifyMe={handleNotifyMe}
        />
      </Card>
      
      <JobCardDialog 
        job={job} 
        isOpen={isOpen} 
        onOpenChange={setIsOpen} 
      />
    </>
  );
};

export default GovernmentJobCard;
