
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Search, Filter, GraduationCap, Clock, Award, Users, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import Logo from '@/components/Logo';
import DesktopNavigation from '@/components/DesktopNavigation';
import MobileNavigation from '@/components/MobileNavigation';
import { scholarships, type Scholarship } from '@/data/scholarships';

const Scholarships = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const navigate = useNavigate();

  const filteredScholarships = scholarships.filter(scholarship => {
    const matchesSearch = scholarship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scholarship.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         scholarship.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLevel = selectedLevel === 'all' || scholarship.level === selectedLevel;
    const matchesCategory = selectedCategory === 'all' || scholarship.category === selectedCategory;
    const matchesType = selectedType === 'all' || scholarship.type === selectedType;
    return matchesSearch && matchesLevel && matchesCategory && matchesType;
  });

  const levels = [...new Set(scholarships.map(s => s.level))];
  const categories = [...new Set(scholarships.map(s => s.category))];
  const types = [...new Set(scholarships.map(s => s.type))];

  const getAmountColor = (amount: string) => {
    if (amount.includes('Full funding') || amount.includes('$') || amount.includes('€')) {
      return 'bg-green-100 text-green-800 border-green-300';
    }
    const rupeeAmount = parseInt(amount.replace(/[₹,\-]/g, '').split('/')[0].replace(/[^0-9]/g, ''));
    if (rupeeAmount >= 100000) return 'bg-green-100 text-green-800 border-green-300';
    if (rupeeAmount >= 50000) return 'bg-blue-100 text-blue-800 border-blue-300';
    return 'bg-yellow-100 text-yellow-800 border-yellow-300';
  };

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
            Scholarship Opportunities
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Discover 50+ active scholarships from government, corporate, and international sources with detailed eligibility and application information
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-blue-600">{scholarships.length}</div>
            <div className="text-sm text-gray-600">Total Scholarships</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-green-600">{scholarships.filter(s => s.type === 'Merit-based').length}</div>
            <div className="text-sm text-gray-600">Merit-based</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-purple-600">{scholarships.filter(s => s.category === 'International').length}</div>
            <div className="text-sm text-gray-600">International</div>
          </Card>
          <Card className="text-center p-4">
            <div className="text-2xl font-bold text-orange-600">{scholarships.filter(s => s.category === 'Technology').length}</div>
            <div className="text-sm text-gray-600">Tech/AI</div>
          </Card>
        </div>

        {/* Filters */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 mb-8 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search scholarships..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500"
              />
            </div>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-full md:w-48 py-3 rounded-lg border-2 border-blue-200">
                <GraduationCap className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                {levels.map(level => (
                  <SelectItem key={level} value={level}>{level}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48 py-3 rounded-lg border-2 border-blue-200">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>{category}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-full md:w-48 py-3 rounded-lg border-2 border-blue-200">
                <Award className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {types.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Scholarship Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredScholarships.map((scholarship) => (
            <Card 
              key={scholarship.id} 
              className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg cursor-pointer"
              onClick={() => navigate(`/scholarships/${scholarship.id}`)}
            >
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex gap-2">
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      {scholarship.level}
                    </Badge>
                    <Badge variant="outline">{scholarship.category}</Badge>
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                  {scholarship.title}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {scholarship.provider} • {scholarship.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Badge className={`${getAmountColor(scholarship.amount)} border font-semibold px-3 py-1`}>
                      {scholarship.amount}
                    </Badge>
                    <div className="text-sm text-gray-600 flex items-center">
                      <Clock className="h-3 w-3 mr-1" />
                      {scholarship.duration}
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center text-red-600">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span className="font-medium">Deadline: {scholarship.deadline}</span>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                    <div className="flex items-center text-blue-700 text-sm font-medium">
                      <Users className="h-4 w-4 mr-2" />
                      {scholarship.applicationFrequency}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 pt-2">
                    {scholarship.tags.slice(0, 3).map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag.replace('_', ' ')}
                      </Badge>
                    ))}
                    {scholarship.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{scholarship.tags.length - 3} more
                      </Badge>
                    )}
                  </div>

                  <Button className="w-full mt-4 group-hover:bg-blue-600">
                    View Full Details
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredScholarships.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No scholarships found matching your criteria.</p>
            <Button 
              onClick={() => {
                setSearchTerm(''); 
                setSelectedLevel('all'); 
                setSelectedCategory('all'); 
                setSelectedType('all');
              }} 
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

export default Scholarships;
