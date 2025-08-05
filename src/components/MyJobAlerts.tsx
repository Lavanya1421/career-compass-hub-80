
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, Edit, Trash2, Plus } from 'lucide-react';

interface JobAlertPreferences {
  email: string;
  selectedJobs: string[];
  filters: {
    engineeringOnly: boolean;
    bankingOnly: boolean;
  };
  createdAt: string;
}

interface MyJobAlertsProps {
  onOpenJobAlerts: () => void;
}

const jobCategoryNames: Record<string, string> = {
  upsc: 'UPSC',
  ssc: 'SSC',
  rbi: 'RBI',
  cds: 'CDS',
  isro: 'ISRO',
  drdo: 'DRDO',
  psu: 'PSU',
  aiims: 'AIIMS',
  'ugc-net': 'UGC NET',
  banking: 'Banking',
  railways: 'Railways',
  engineering: 'Engineering',
  teaching: 'Teaching',
  police: 'Police',
  gate: 'GATE',
};

const MyJobAlerts: React.FC<MyJobAlertsProps> = ({ onOpenJobAlerts }) => {
  const [preferences, setPreferences] = useState<JobAlertPreferences | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('jobAlertPreferences');
    if (stored) {
      try {
        setPreferences(JSON.parse(stored));
      } catch (error) {
        console.error('Error parsing job alert preferences:', error);
        localStorage.removeItem('jobAlertPreferences');
      }
    }
  }, []);

  const handleDeleteAlerts = () => {
    localStorage.removeItem('jobAlertPreferences');
    setPreferences(null);
  };

  if (!preferences) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="h-5 w-5" />
            📋 My Job Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-6">
            <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">No job alerts set up yet</p>
            <Button onClick={onOpenJobAlerts} className="bg-gradient-to-r from-blue-500 to-purple-600">
              <Plus className="h-4 w-4 mr-2" />
              Set Up Job Alerts
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          📋 My Job Alerts
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center gap-2 text-green-800 font-medium mb-2">
            <Bell className="h-4 w-4" />
            Active Alerts for: {preferences.email}
          </div>
          <p className="text-sm text-green-700">
            You'll be notified when notifications for your selected job categories are released.
          </p>
        </div>

        <div className="space-y-3">
          <h4 className="font-medium">Selected Categories ({preferences.selectedJobs.length})</h4>
          <div className="flex flex-wrap gap-2">
            {preferences.selectedJobs.map(jobId => (
              <Badge key={jobId} variant="secondary" className="bg-blue-100 text-blue-800">
                {jobCategoryNames[jobId] || jobId}
              </Badge>
            ))}
          </div>
        </div>

        {(preferences.filters.engineeringOnly || preferences.filters.bankingOnly) && (
          <div className="space-y-2">
            <h4 className="font-medium">Active Filters</h4>
            <div className="flex gap-2">
              {preferences.filters.engineeringOnly && (
                <Badge variant="outline">Engineering Only</Badge>
              )}
              {preferences.filters.bankingOnly && (
                <Badge variant="outline">Banking Only</Badge>
              )}
            </div>
          </div>
        )}

        <div className="flex gap-2 pt-4">
          <Button 
            onClick={onOpenJobAlerts} 
            variant="outline" 
            size="sm"
            className="flex-1"
          >
            <Edit className="h-4 w-4 mr-2" />
            Edit Selections
          </Button>
          <Button 
            onClick={handleDeleteAlerts} 
            variant="outline" 
            size="sm"
            className="text-red-600 hover:text-red-700"
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Delete
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default MyJobAlerts;
