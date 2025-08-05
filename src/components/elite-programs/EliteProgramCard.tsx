
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Building, Clock, DollarSign, Users, Calendar } from 'lucide-react';
import { EliteFresherProgram } from '@/data/eliteFresherPrograms';
import { useNavigate } from 'react-router-dom';

interface EliteProgramCardProps {
  program: EliteFresherProgram;
}

const EliteProgramCard: React.FC<EliteProgramCardProps> = ({ program }) => {
  const navigate = useNavigate();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-red-100 text-red-800';
      case 'upcoming': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleViewDetails = () => {
    navigate(`/elite-programs/${program.id}`);
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg h-full">
      <CardHeader>
        <div className="flex items-start justify-between mb-2">
          <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg flex items-center justify-center">
            <Building className="h-6 w-6 text-white" />
          </div>
          <div className="flex flex-col gap-2">
            <Badge className={getStatusColor(program.registrationStatus)}>
              {program.registrationStatus.charAt(0).toUpperCase() + program.registrationStatus.slice(1)}
            </Badge>
            <Badge className={getDifficultyColor(program.difficulty)}>
              {program.difficulty}
            </Badge>
          </div>
        </div>
        
        <CardTitle className="text-lg group-hover:text-indigo-600 transition-colors line-clamp-2">
          {program.title}
        </CardTitle>
        
        <CardDescription className="text-sm font-medium text-indigo-600">
          {program.company}
        </CardDescription>
        
        <p className="text-sm text-gray-600 line-clamp-2">
          {program.description}
        </p>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3 mb-4">
          <div className="flex items-center gap-2 text-sm">
            <DollarSign className="h-4 w-4 text-green-600" />
            <span className="font-medium">{program.salary}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Clock className="h-4 w-4 text-blue-600" />
            <span>{program.duration}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-purple-600" />
            <span>{program.roles.length} role(s) available</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-orange-600" />
            <span>{program.pastTrends.dates}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {program.tags.slice(0, 3).map((tag, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
          {program.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{program.tags.length - 3} more
            </Badge>
          )}
        </div>

        <Button 
          className="w-full group-hover:bg-indigo-600" 
          onClick={handleViewDetails}
        >
          View Full Details
        </Button>
      </CardContent>
    </Card>
  );
};

export default EliteProgramCard;
