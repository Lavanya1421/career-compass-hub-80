
import React from 'react';
import { Search, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface JobFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedRank: string;
  setSelectedRank: (rank: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  categories: string[];
  resultsCount: number;
  totalCount: number;
}

const JobFilters: React.FC<JobFiltersProps> = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedRank,
  setSelectedRank,
  sortBy,
  setSortBy,
  categories,
  resultsCount,
  totalCount
}) => {
  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setSelectedRank('all');
  };

  return (
    <div className="space-y-4 mb-8">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
        <Input
          placeholder="Search jobs by title, department, or category..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 py-3 rounded-lg border-2 border-blue-200 focus:border-blue-500"
        />
      </div>

      {/* Filter Controls */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Filters:</span>
        </div>
        
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Select Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map(category => (
              <SelectItem key={category} value={category}>{category}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={selectedRank} onValueChange={setSelectedRank}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Select Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="National">National</SelectItem>
            <SelectItem value="State">State</SelectItem>
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Sort By" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="featured">Featured First</SelectItem>
            <SelectItem value="deadline">By Deadline</SelectItem>
            <SelectItem value="posts">By Vacancies</SelectItem>
          </SelectContent>
        </Select>

        {(searchTerm || selectedCategory !== 'all' || selectedRank !== 'all') && (
          <Button 
            variant="outline" 
            onClick={clearFilters}
            className="text-sm"
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Results Summary */}
      <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
        Showing {resultsCount} of {totalCount} government jobs
        {searchTerm && ` matching "${searchTerm}"`}
        {selectedCategory !== 'all' && ` in ${selectedCategory}`}
        {selectedRank !== 'all' && ` at ${selectedRank} level`}
      </div>
    </div>
  );
};

export default JobFilters;
