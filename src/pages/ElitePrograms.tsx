
import React, { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter, Sparkles, TrendingUp, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from '@/components/Logo';
import MobileNavigation from '@/components/MobileNavigation';
import DesktopNavigation from '@/components/DesktopNavigation';
import EliteProgramCard from '@/components/elite-programs/EliteProgramCard';
import { eliteFresherPrograms } from '@/data/eliteFresherPrograms';

const ElitePrograms = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const filteredPrograms = useMemo(() => {
    return eliteFresherPrograms.filter(program => {
      const matchesSearch = program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          program.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          program.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          program.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesStatus = statusFilter === 'all' || program.registrationStatus === statusFilter;
      const matchesDifficulty = difficultyFilter === 'all' || program.difficulty === difficultyFilter;
      
      return matchesSearch && matchesStatus && matchesDifficulty;
    });
  }, [searchTerm, statusFilter, difficultyFilter]);

  const statusCounts = useMemo(() => {
    return {
      total: eliteFresherPrograms.length,
      open: eliteFresherPrograms.filter(p => p.registrationStatus === 'open').length,
      upcoming: eliteFresherPrograms.filter(p => p.registrationStatus === 'upcoming').length,
      closed: eliteFresherPrograms.filter(p => p.registrationStatus === 'closed').length,
    };
  }, []);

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

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <Badge className="mb-4 bg-purple-100 text-purple-700 hover:bg-purple-200">
            <Sparkles className="h-4 w-4 mr-1" />
            Elite Hiring Programs
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Elite Fresher Programs & Pre-placement Tracks
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Discover 30+ premium hiring programs from top companies across India. 
            From HCL Elite Cadre to Google Summer of Code - find the perfect opportunity to kickstart your career.
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-600">{statusCounts.total}</div>
              <div className="text-sm text-gray-600">Total Programs</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600">{statusCounts.open}</div>
              <div className="text-sm text-gray-600">Open Now</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600">{statusCounts.upcoming}</div>
              <div className="text-sm text-gray-600">Upcoming</div>
            </div>
            <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4">
              <div className="text-2xl font-bold text-orange-600">₹8-25L</div>
              <div className="text-sm text-gray-600">Avg. Package</div>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 mb-8 shadow-lg">
          <div className="grid md:grid-cols-4 gap-4">
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search programs, companies, or technologies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Registration Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Difficulty Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="Easy">Easy</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center gap-2 mt-4">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600">
              Showing {filteredPrograms.length} of {eliteFresherPrograms.length} programs
            </span>
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((program) => (
            <EliteProgramCard
              key={program.id}
              program={program}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredPrograms.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No programs found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your search criteria or filters</p>
            <Button onClick={() => {
              setSearchTerm('');
              setStatusFilter('all');
              setDifficultyFilter('all');
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </section>

      {/* Call to Action */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Apply for Elite Programs?
          </h2>
          <p className="text-xl mb-8 text-purple-100">
            Don't miss out on these premium opportunities. Start your preparation today!
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" className="shadow-lg" asChild>
              <Link to="/resume-builder">
                Build Your Resume
              </Link>
            </Button>
            <Button size="lg" variant="secondary" className="shadow-lg" asChild>
              <Link to="/ai-coach">
                <Sparkles className="h-5 w-5 mr-2" />
                Get AI Guidance
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ElitePrograms;
