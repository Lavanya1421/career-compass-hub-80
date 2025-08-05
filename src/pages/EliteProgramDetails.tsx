
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, ExternalLink, Calendar, DollarSign, Users, Clock, GraduationCap, TrendingUp, BookOpen, FileText, Video, Globe } from 'lucide-react';
import Logo from '@/components/Logo';
import DesktopNavigation from '@/components/DesktopNavigation';
import MobileNavigation from '@/components/MobileNavigation';
import { eliteFresherPrograms } from '@/data/eliteFresherPrograms';

const EliteProgramDetails = () => {
  const { programId } = useParams();
  const navigate = useNavigate();
  
  const program = eliteFresherPrograms.find(p => p.id === programId);

  if (!program) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Program Not Found</h1>
          <Button onClick={() => navigate('/elite-programs')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Programs
          </Button>
        </div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-50">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Logo />
            <DesktopNavigation />
            <MobileNavigation />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="outline" className="mb-6" asChild>
          <Link to="/elite-programs">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Elite Programs
          </Link>
        </Button>

        {/* Program Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <GraduationCap className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{program.title}</h1>
                  <p className="text-xl text-indigo-600 font-semibold">{program.company}</p>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{program.description}</p>
            </div>
            <div className="flex flex-col gap-2 ml-6">
              <Badge className={getStatusColor(program.registrationStatus)}>
                {program.registrationStatus.charAt(0).toUpperCase() + program.registrationStatus.slice(1)}
              </Badge>
              <Badge className={getDifficultyColor(program.difficulty)}>
                {program.difficulty}
              </Badge>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-green-700 mb-1">
                <DollarSign className="h-5 w-5" />
                <span className="font-semibold">Package</span>
              </div>
              <div className="text-lg font-bold text-green-800">{program.salary}</div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-blue-700 mb-1">
                <Clock className="h-5 w-5" />
                <span className="font-semibold">Duration</span>
              </div>
              <div className="text-lg font-bold text-blue-800">{program.duration}</div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-purple-700 mb-1">
                <Users className="h-5 w-5" />
                <span className="font-semibold">Roles</span>
              </div>
              <div className="text-lg font-bold text-purple-800">{program.roles.length} Available</div>
            </div>
            <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-orange-700 mb-1">
                <Calendar className="h-5 w-5" />
                <span className="font-semibold">Timeline</span>
              </div>
              <div className="text-lg font-bold text-orange-800">{program.pastTrends.dates}</div>
            </div>
          </div>

          {/* Apply Button */}
          {program.registrationLink && (
            <Button size="lg" className="w-full md:w-auto" asChild>
              <a href={program.registrationLink} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-5 w-5 mr-2" />
                Apply Now
              </a>
            </Button>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Eligibility Criteria */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-indigo-600" />
                  Eligibility Criteria
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {program.eligibility.map((criteria, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2"></div>
                      <span className="text-gray-700">{criteria}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Selection Process */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                  Selection Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {program.selectionProcess.map((step, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-semibold text-sm">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-700">{step}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Syllabus */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-green-600" />
                  Syllabus & Preparation Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {program.syllabus.map((topic, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <BookOpen className="h-4 w-4 text-green-600" />
                      <span className="text-gray-700">{topic}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Roles Available */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-purple-600" />
                  Available Roles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {program.roles.map((role, index) => (
                    <Badge key={index} variant="outline" className="p-3 justify-center">
                      {role}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Past Trends */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Past Trends & Statistics</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-700 mb-1">Selections</p>
                  <p className="text-sm text-gray-600">{program.pastTrends.selections}</p>
                </div>
                <Separator />
                <div>
                  <p className="font-semibold text-gray-700 mb-2">Key Trends</p>
                  <ul className="space-y-1">
                    {program.pastTrends.trends.map((trend, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                        <div className="w-1 h-1 bg-gray-400 rounded-full mt-2"></div>
                        {trend}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Future Predictions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Future Predictions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {program.futurePredictions.map((prediction, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                      <TrendingUp className="h-3 w-3 text-blue-500 mt-1" />
                      {prediction}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Resources */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Preparation Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {program.resources.map((resource, index) => (
                  <a key={index} href={resource.link} target="_blank" rel="noopener noreferrer" 
                     className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                    {resource.type === 'pdf' && <FileText className="h-4 w-4 text-red-500" />}
                    {resource.type === 'video' && <Video className="h-4 w-4 text-blue-500" />}
                    {resource.type === 'website' && <Globe className="h-4 w-4 text-green-500" />}
                    <span className="text-sm font-medium">{resource.title}</span>
                    <ExternalLink className="h-3 w-3 text-gray-400 ml-auto" />
                  </a>
                ))}
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Program Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {program.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Bottom Description */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>About This Program</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none text-gray-700">
              <p className="mb-4">
                The <strong>{program.title}</strong> is one of the most prestigious hiring programs offered by {program.company}. 
                This elite program is specifically designed for high-potential fresh graduates who want to accelerate their career growth 
                in the technology industry.
              </p>
              <p className="mb-4">
                With a competitive package of <strong>{program.salary}</strong>, this program offers extensive training, 
                mentorship, and exposure to cutting-edge technologies. Successful candidates will work on challenging projects 
                and have the opportunity to make significant contributions to the company's growth.
              </p>
              <p>
                The program typically sees high competition with {program.pastTrends.selections} in recent years. 
                Candidates are advised to prepare thoroughly, focusing on the key areas mentioned in the syllabus and 
                staying updated with the latest industry trends.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default EliteProgramDetails;
