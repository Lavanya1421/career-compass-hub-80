
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Search, Filter, TrendingUp, Users, DollarSign, Clock, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '@/components/Logo';
import DesktopNavigation from '@/components/DesktopNavigation';
import MobileNavigation from '@/components/MobileNavigation';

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
    roadmap: ["Learn Programming → Build Projects → Internships → Job"]
  },
  {
    id: 2,
    title: "Data Scientist",
    stream: "Technology",
    description: "Analyze complex data to help businesses make decisions",
    skills: ["Python", "Statistics", "Machine Learning", "SQL"],
    companies: ["Netflix", "Uber", "Airbnb", "Meta"],
    salaryRange: "₹8-30 LPA",
    growth: "Very High",
    timeToEntry: "4-5 years",
    degrees: ["B.Tech", "M.Sc Statistics", "MBA Analytics"],
    roadmap: ["Math/Stats → Programming → Projects → Certifications → Job"]
  },
  {
    id: 3,
    title: "Digital Marketing Manager",
    stream: "Commerce",
    description: "Plan and execute digital marketing strategies",
    skills: ["SEO", "Social Media", "Analytics", "Content Creation"],
    companies: ["Flipkart", "Zomato", "Paytm", "BYJU'S"],
    salaryRange: "₹4-15 LPA",
    growth: "High",
    timeToEntry: "2-3 years",
    degrees: ["BBA", "MBA", "B.Com", "Mass Communication"],
    roadmap: ["Learn Digital Tools → Internship → Certifications → Manager Role"]
  },
  {
    id: 4,
    title: "Chartered Accountant",
    stream: "Commerce",
    description: "Provide financial advice and audit services",
    skills: ["Accounting", "Taxation", "Audit", "Financial Analysis"],
    companies: ["Big 4 Firms", "MNCs", "Banks", "Consulting"],
    salaryRange: "₹6-20 LPA",
    growth: "Stable High",
    timeToEntry: "3-5 years",
    degrees: ["CA", "B.Com", "M.Com"],
    roadmap: ["B.Com → CA Foundation → Intermediate → Final → Practice"]
  },
  {
    id: 5,
    title: "Clinical Psychologist",
    stream: "Arts",
    description: "Diagnose and treat mental health disorders",
    skills: ["Psychology", "Counseling", "Research", "Communication"],
    companies: ["Hospitals", "Clinics", "NGOs", "Private Practice"],
    salaryRange: "₹3-12 LPA",
    growth: "Moderate",
    timeToEntry: "6-8 years",
    degrees: ["BA Psychology", "MA Psychology", "M.Phil"],
    roadmap: ["BA → MA → M.Phil → License → Practice"]
  },
  {
    id: 6,
    title: "Civil Engineer",
    stream: "Engineering",
    description: "Design and supervise construction projects",
    skills: ["AutoCAD", "Project Management", "Structural Design"],
    companies: ["L&T", "Tata Projects", "Government", "Real Estate"],
    salaryRange: "₹3-15 LPA",
    growth: "Moderate",
    timeToEntry: "4 years",
    degrees: ["B.Tech Civil", "Diploma Civil"],
    roadmap: ["B.Tech → Internship → Site Experience → Project Manager"]
  }
];

const Careers = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStream, setSelectedStream] = useState('all');
  const navigate = useNavigate();

  const filteredCareers = careerData.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         career.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStream = selectedStream === 'all' || career.stream === selectedStream;
    return matchesSearch && matchesStream;
  });

  const streams = [...new Set(careerData.map(career => career.stream))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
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
        <div className="text-center max-w-4xl mx-auto mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Explore Career Paths
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Discover your perfect career match with detailed roadmaps and insights across 50+ job roles and fields
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search careers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500"
              />
            </div>
            <Select value={selectedStream} onValueChange={setSelectedStream}>
              <SelectTrigger className="w-full md:w-48 py-3 rounded-lg border-2 border-blue-200">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by stream" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Streams</SelectItem>
                {streams.map(stream => (
                  <SelectItem key={stream} value={stream}>{stream}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Career Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCareers.map((career) => (
            <Card 
              key={career.id} 
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg cursor-pointer"
              onClick={() => navigate(`/careers/${career.id}`)}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                    {career.stream}
                  </Badge>
                  <div className="flex items-center text-green-600">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">{career.growth}</span>
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                  {career.title}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {career.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-gray-600">
                      <DollarSign className="h-4 w-4 mr-1" />
                      {career.salaryRange}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-4 w-4 mr-1" />
                      {career.timeToEntry}
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Key Skills:</p>
                    <div className="flex flex-wrap gap-1">
                      {career.skills.slice(0, 3).map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span className="text-sm">{career.companies.slice(0, 2).join(', ')} +{career.companies.length - 2} more</span>
                  </div>

                  <Button className="w-full mt-4 group-hover:bg-blue-600">
                    View Detailed Roadmap
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCareers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No careers found matching your criteria.</p>
            <Button 
              onClick={() => {setSearchTerm(''); setSelectedStream('all');}} 
              className="mt-4"
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Back to Home */}
        <div className="mt-8 text-center">
          <Button asChild variant="outline">
            <Link to="/">← Back to Home</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Careers;
