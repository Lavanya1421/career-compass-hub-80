
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, TrendingUp, DollarSign, Clock, GraduationCap, Building, BookOpen, Users, Target } from 'lucide-react';
import Logo from '@/components/Logo';
import DesktopNavigation from '@/components/DesktopNavigation';
import MobileNavigation from '@/components/MobileNavigation';

// Sample career data - you can move this to a separate data file
const careerData = [
  {
    id: 1,
    title: "Software Engineer",
    stream: "Engineering",
    description: "Design, develop, and maintain software applications",
    skills: ["Programming", "Problem Solving", "System Design"],
    companies: ["Google", "Microsoft", "Apple", "Amazon"],
    salaryRange: "₹6-25 LPA",
    growth: "High",
    timeToEntry: "4 years",
    degrees: ["B.Tech CSE", "B.Sc CS", "MCA"],
    roadmap: ["Learn Programming → Build Projects → Internships → Job"],
    detailedDescription: "Software engineering is one of the most sought-after careers in the technology industry. As a software engineer, you'll be responsible for designing, developing, testing, and maintaining software applications that power everything from mobile apps to enterprise systems.",
    futureScope: "The demand for software engineers continues to grow exponentially with digital transformation across industries. Emerging fields like AI, machine learning, and cloud computing offer exciting opportunities.",
    preparationTips: [
      "Master at least one programming language thoroughly",
      "Build a strong portfolio of projects",
      "Practice data structures and algorithms",
      "Contribute to open source projects",
      "Develop soft skills and communication abilities"
    ]
  }
  // Add more careers as needed
];

const CareerDetails = () => {
  const { careerId } = useParams();
  const navigate = useNavigate();
  
  const career = careerData.find(c => c.id === parseInt(careerId || '0'));

  if (!career) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Career Not Found</h1>
          <Button onClick={() => navigate('/careers')}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Careers
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-blue-100 sticky top-0 z-50">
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
          <Link to="/careers">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Career Exploration
          </Link>
        </Button>

        {/* Career Header */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <BookOpen className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{career.title}</h1>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    {career.stream}
                  </Badge>
                </div>
              </div>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">{career.description}</p>
            </div>
            <div className="flex items-center text-green-600 ml-6">
              <TrendingUp className="h-6 w-6 mr-2" />
              <span className="text-xl font-semibold">{career.growth} Growth</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-green-700 mb-1">
                <DollarSign className="h-5 w-5" />
                <span className="font-semibold">Salary Range</span>
              </div>
              <div className="text-lg font-bold text-green-800">{career.salaryRange}</div>
            </div>
            <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-blue-700 mb-1">
                <Clock className="h-5 w-5" />
                <span className="font-semibold">Time to Entry</span>
              </div>
              <div className="text-lg font-bold text-blue-800">{career.timeToEntry}</div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-purple-700 mb-1">
                <GraduationCap className="h-5 w-5" />
                <span className="font-semibold">Education</span>
              </div>
              <div className="text-lg font-bold text-purple-800">{career.degrees.length} Pathways</div>
            </div>
            <div className="bg-gradient-to-r from-orange-50 to-orange-100 p-4 rounded-lg">
              <div className="flex items-center gap-2 text-orange-700 mb-1">
                <Building className="h-5 w-5" />
                <span className="font-semibold">Top Companies</span>
              </div>
              <div className="text-lg font-bold text-orange-800">{career.companies.length}+ Hiring</div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Required Skills */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-6 w-6 text-indigo-600" />
                  Key Skills Required
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {career.skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 bg-indigo-50 rounded-lg">
                      <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Career Roadmap */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-6 w-6 text-blue-600" />
                  Career Roadmap
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <p className="text-blue-800 font-medium text-lg">{career.roadmap}</p>
                </div>
              </CardContent>
            </Card>

            {/* Required Degrees */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-green-600" />
                  Educational Pathways
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-3">
                  {career.degrees.map((degree, index) => (
                    <Badge key={index} variant="outline" className="p-3 justify-center text-sm">
                      {degree}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Preparation Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-6 w-6 text-purple-600" />
                  Preparation Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {career.preparationTips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center font-semibold text-sm">
                        {index + 1}
                      </div>
                      <p className="text-gray-700 pt-1">{tip}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Top Companies */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building className="h-5 w-5 text-orange-600" />
                  Top Hiring Companies
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {career.companies.map((company, index) => (
                    <li key={index} className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                      <Users className="h-4 w-4 text-orange-600" />
                      <span className="text-gray-700 font-medium">{company}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Growth Prospects */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Growth Prospects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600 mb-2">{career.growth}</div>
                  <p className="text-sm text-gray-600">Career Growth Potential</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Detailed Description */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>About This Career</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose max-w-none text-gray-700">
              <p className="mb-4">{career.detailedDescription}</p>
              <Separator className="my-6" />
              <h3 className="text-xl font-semibold mb-3">Future Scope</h3>
              <p className="mb-4">{career.futureScope}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CareerDetails;
