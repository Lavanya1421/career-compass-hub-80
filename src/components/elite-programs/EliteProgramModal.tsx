
import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Building, 
  DollarSign, 
  Clock, 
  Users, 
  CheckCircle, 
  BookOpen, 
  TrendingUp, 
  ExternalLink,
  FileText,
  Video,
  Globe
} from 'lucide-react';
import { EliteFresherProgram } from '@/data/eliteFresherPrograms';

interface EliteProgramModalProps {
  program: EliteFresherProgram | null;
  open: boolean;
  onClose: () => void;
}

const EliteProgramModal: React.FC<EliteProgramModalProps> = ({ program, open, onClose }) => {
  if (!program) return null;

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="h-4 w-4" />;
      case 'video': return <Video className="h-4 w-4" />;
      case 'website': return <Globe className="h-4 w-4" />;
      default: return <ExternalLink className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-red-100 text-red-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
              <Building className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <DialogTitle className="text-xl">{program.title}</DialogTitle>
              <p className="text-indigo-600 font-medium">{program.company}</p>
            </div>
            <Badge className={getStatusColor(program.registrationStatus)}>
              {program.registrationStatus.charAt(0).toUpperCase() + program.registrationStatus.slice(1)}
            </Badge>
          </div>
          <p className="text-gray-600">{program.description}</p>
        </DialogHeader>

        <div className="space-y-6">
          {/* Key Information */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-green-600" />
              <div>
                <p className="text-sm text-gray-500">Package</p>
                <p className="font-medium">{program.salary}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-500">Duration</p>
                <p className="font-medium">{program.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-500">Difficulty</p>
                <p className="font-medium">{program.difficulty}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Eligibility */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Eligibility Criteria
            </h3>
            <ul className="space-y-2">
              {program.eligibility.map((criteria, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <span className="text-gray-700">{criteria}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Roles */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Roles Offered</h3>
            <div className="flex flex-wrap gap-2">
              {program.roles.map((role, index) => (
                <Badge key={index} variant="outline" className="text-sm">
                  {role}
                </Badge>
              ))}
            </div>
          </div>

          {/* Selection Process */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Selection Process</h3>
            <div className="space-y-2">
              {program.selectionProcess.map((step, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm font-medium">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Syllabus */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-blue-600" />
              Syllabus & Topics
            </h3>
            <div className="grid md:grid-cols-2 gap-2">
              {program.syllabus.map((topic, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <span className="text-gray-700">{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Past Trends */}
          <div>
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-600" />
              Past Trends & Statistics
            </h3>
            <div className="bg-orange-50 p-4 rounded-lg">
              <p className="font-medium text-orange-800 mb-2">{program.pastTrends.selections}</p>
              <p className="text-orange-700 mb-3">{program.pastTrends.dates}</p>
              <ul className="space-y-1">
                {program.pastTrends.trends.map((trend, index) => (
                  <li key={index} className="text-orange-700 text-sm">• {trend}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Future Predictions */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Future Predictions & Trends</h3>
            <div className="bg-purple-50 p-4 rounded-lg">
              <ul className="space-y-2">
                {program.futurePredictions.map((prediction, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
                    <span className="text-purple-700">{prediction}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Useful Resources</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {program.resources.map((resource, index) => (
                <div key={index} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  {getResourceIcon(resource.type)}
                  <div className="flex-1">
                    <p className="font-medium">{resource.title}</p>
                    <p className="text-sm text-gray-500 capitalize">{resource.type}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-gray-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {program.tags.map((tag, index) => (
                <Badge key={index} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Action Button */}
          {program.registrationStatus === 'open' && program.registrationLink && (
            <div className="pt-4">
              <Button className="w-full" size="lg" asChild>
                <a href={program.registrationLink} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Apply Now
                </a>
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EliteProgramModal;
