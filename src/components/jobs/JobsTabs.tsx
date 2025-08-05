
import React from 'react';
import { Building, Trophy, Briefcase, Star, Search } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GovernmentJobNew } from '@/data/governmentJobsNew';
import { PrivateJob } from '@/data/privateJobs';
import { allGovernmentJobs } from '@/data/governmentJobs';
import GovernmentJobCard from '@/components/GovernmentJobCard';
import PrivateJobCard from '@/components/PrivateJobCard';

interface JobsTabsProps {
  sortedNewGovJobs: GovernmentJobNew[];
  filteredGovJobs: typeof allGovernmentJobs;
  filteredPrivateJobs: PrivateJob[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedRank: string;
  setSelectedRank: (rank: string) => void;
  setSelectedPrivateJob: (job: PrivateJob | null) => void;
  governmentJobsNewLength: number;
  allGovernmentJobsLength: number;
  privateJobsLength: number;
}

const JobsTabs: React.FC<JobsTabsProps> = ({
  sortedNewGovJobs,
  filteredGovJobs,
  filteredPrivateJobs,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  selectedRank,
  setSelectedRank,
  setSelectedPrivateJob,
  governmentJobsNewLength,
  allGovernmentJobsLength,
  privateJobsLength
}) => {
  return (
    <Tabs defaultValue="new-government" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="new-government" className="flex items-center gap-2">
          <Trophy className="h-4 w-4" />
          Latest Govt Jobs ({governmentJobsNewLength})
        </TabsTrigger>
        <TabsTrigger value="government" className="flex items-center gap-2">
          <Building className="h-4 w-4" />
          More Govt Jobs ({allGovernmentJobsLength})
        </TabsTrigger>
        <TabsTrigger value="private" className="flex items-center gap-2">
          <Briefcase className="h-4 w-4" />
          Private Sector ({privateJobsLength})
        </TabsTrigger>
      </TabsList>

      {/* New Government Jobs Tab */}
      <TabsContent value="new-government" className="space-y-6">
        {sortedNewGovJobs.length === 0 ? (
          <Card className="p-8 text-center">
            <CardContent>
              <div className="text-gray-500 mb-4">
                <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <h3 className="text-lg font-semibold mb-2">No jobs found</h3>
                <p>Try adjusting your search criteria or filters</p>
              </div>
              <Button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSelectedRank('all');
                }}
                variant="outline"
              >
                Clear All Filters
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            {/* Featured Jobs Section */}
            {sortedNewGovJobs.some(job => job.featured) && (
              <section>
                <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                  <Star className="h-6 w-6 text-yellow-500" />
                  Featured Government Jobs
                </h2>
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {sortedNewGovJobs.filter(job => job.featured).map((job) => (
                    <GovernmentJobCard key={job.id} job={job} />
                  ))}
                </div>
              </section>
            )}

            {/* All Jobs Section */}
            <section>
              <h2 className="text-2xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                <Building className="h-6 w-6 text-blue-600" />
                All Government Jobs
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {sortedNewGovJobs.map((job) => (
                  <GovernmentJobCard key={job.id} job={job} />
                ))}
              </div>
            </section>
          </>
        )}
      </TabsContent>

      {/* Government Jobs Tab */}
      <TabsContent value="government" className="space-y-8">
        <div className="space-y-8">
          {filteredGovJobs.map((job) => (
            <GovernmentJobCard
              key={`gov-job-${job.exam_id}`}
              job={{
                id: `gov-job-${job.exam_id}`,
                title: job.exam_name,
                department: job.conducting_body,
                rank: job.rank <= 10 ? 'National' : 'State',
                location: 'PAN India',
                category: job.tags.length > 0 ? job.tags[0] : 'General',
                eligibility: job.eligibility.education,
                age_limit: job.eligibility.age_limit.general || 'Not specified',
                application_dates: {
                  start: job.important_dates.application_start,
                  end: job.important_dates.application_end,
                },
                exam_dates: job.important_dates.exam_date || '',
                salary_range: job.summary.salary_range || '',
                total_posts: job.summary.total_posts?.toString() || '',
                tags: job.tags,
                description: `Detailed info for ${job.exam_name} is available on the official website.`,
                link: '#',
                featured: false,
              }}
            />
          ))}
        </div>
      </TabsContent>

      {/* Private Jobs Tab */}
      <TabsContent value="private" className="space-y-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrivateJobs.map((job) => (
            <PrivateJobCard key={job.job_id} job={job} onViewDetails={setSelectedPrivateJob} />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
};

export default JobsTabs;
