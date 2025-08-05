
import React, { useState, useCallback } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Bell, Mail, CheckCircle, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface JobAlertModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const jobCategories = [
  { id: 'upsc', name: 'UPSC', description: 'Civil Services, IAS, IPS' },
  { id: 'ssc', name: 'SSC', description: 'Staff Selection Commission' },
  { id: 'rbi', name: 'RBI', description: 'Reserve Bank of India' },
  { id: 'cds', name: 'CDS', description: 'Combined Defence Services' },
  { id: 'isro', name: 'ISRO', description: 'Space Research Organisation' },
  { id: 'drdo', name: 'DRDO', description: 'Defence Research & Development' },
  { id: 'psu', name: 'PSU', description: 'Public Sector Undertakings' },
  { id: 'aiims', name: 'AIIMS', description: 'Medical Institute Jobs' },
  { id: 'ugc-net', name: 'UGC NET', description: 'University Grants Commission' },
  { id: 'banking', name: 'Banking', description: 'SBI, IBPS, PO' },
  { id: 'railways', name: 'Railways', description: 'RRB, NTPC' },
  { id: 'engineering', name: 'Engineering', description: 'Engineering Jobs' },
  { id: 'teaching', name: 'Teaching', description: 'Teaching Jobs, TET' },
  { id: 'police', name: 'Police', description: 'Police & Security Jobs' },
  { id: 'gate', name: 'GATE', description: 'Graduate Aptitude Test' },
];

const JobAlertModal: React.FC<JobAlertModalProps> = ({ isOpen, onOpenChange }) => {
  const [email, setEmail] = useState('');
  const [selectedJobs, setSelectedJobs] = useState<string[]>([]);
  const [filters, setFilters] = useState({
    engineeringOnly: false,
    bankingOnly: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const { toast } = useToast();

  const handleJobToggle = useCallback((jobId: string, checked: boolean) => {
    console.log('Toggling job:', jobId, 'to:', checked);
    setSelectedJobs(prev => {
      if (checked) {
        return prev.includes(jobId) ? prev : [...prev, jobId];
      } else {
        return prev.filter(id => id !== jobId);
      }
    });
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted with:', { email, selectedJobs, filters });
    
    if (!email || selectedJobs.length === 0) {
      toast({
        title: "Please fill in all fields",
        description: "Email and at least one job category are required.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Store preferences
      const preferences = {
        email,
        selectedJobs,
        filters,
        createdAt: new Date().toISOString()
      };
      
      localStorage.setItem('jobAlertPreferences', JSON.stringify(preferences));
      
      // Show success state
      setShowSuccess(true);
      
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  }, [email, selectedJobs, filters, toast]);

  const handleDialogChange = useCallback((open: boolean) => {
    console.log('Dialog state changing to:', open);
    if (!open) {
      // Reset form when closing
      setShowSuccess(false);
      setEmail('');
      setSelectedJobs([]);
      setFilters({ engineeringOnly: false, bankingOnly: false });
    }
    onOpenChange(open);
  }, [onOpenChange]);

  return (
    <Dialog open={isOpen} onOpenChange={handleDialogChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        {showSuccess ? (
          // Success State
          <div className="text-center py-8">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Alert Set Successfully! ✅</h2>
            <p className="text-muted-foreground mb-6">
              You'll be notified when notifications for your selected job categories are released.
            </p>
            <Button onClick={() => handleDialogChange(false)}>
              Done
            </Button>
          </div>
        ) : (
          // Form State
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-xl">
                <Bell className="h-5 w-5 text-blue-600" />
                🔔 Set Up Job Alerts
              </DialogTitle>
              <DialogDescription>
                Get notified when your selected government jobs release new notifications
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  required
                />
              </div>

              {/* Job Categories */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Select Job Categories</Label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {jobCategories.map((job) => (
                    <div
                      key={job.id}
                      className={`border rounded-lg p-3 transition-all ${
                        selectedJobs.includes(job.id)
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-border hover:border-muted-foreground'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id={`job-${job.id}`}
                          checked={selectedJobs.includes(job.id)}
                          onCheckedChange={(checked) => handleJobToggle(job.id, !!checked)}
                          className="mt-1"
                        />
                        <label 
                          htmlFor={`job-${job.id}`}
                          className="flex-1 cursor-pointer"
                        >
                          <div className="font-medium">{job.name}</div>
                          <div className="text-sm text-muted-foreground">{job.description}</div>
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Filters */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">Additional Filters</Label>
                <div className="space-y-3 p-4 border rounded-lg bg-muted/50">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Engineering Jobs Only</Label>
                      <p className="text-xs text-muted-foreground">Focus on technical roles</p>
                    </div>
                    <Switch
                      checked={filters.engineeringOnly}
                      onCheckedChange={(checked) => 
                        setFilters(prev => ({ ...prev, engineeringOnly: checked }))
                      }
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Banking Jobs Only</Label>
                      <p className="text-xs text-muted-foreground">Focus on banking sector</p>
                    </div>
                    <Switch
                      checked={filters.bankingOnly}
                      onCheckedChange={(checked) => 
                        setFilters(prev => ({ ...prev, bankingOnly: checked }))
                      }
                    />
                  </div>
                </div>
              </div>

              {/* Selected Jobs Preview */}
              {selectedJobs.length > 0 && (
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Selected Categories ({selectedJobs.length}):</Label>
                  <div className="flex flex-wrap gap-2">
                    {selectedJobs.map(jobId => {
                      const job = jobCategories.find(j => j.id === jobId);
                      return (
                        <Badge key={jobId} variant="secondary" className="bg-blue-100 text-blue-800">
                          {job?.name}
                        </Badge>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Setting up alerts...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Bell className="h-4 w-4" />
                    Submit
                  </div>
                )}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default JobAlertModal;
