
import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { allGovernmentJobs } from '@/data/governmentJobs';
import { privateJobs, type PrivateJob } from '@/data/privateJobs';
import { governmentJobsNew } from '@/data/governmentJobsNew';
import JobFilters from '@/components/jobs/JobFilters';
import JobDetailView from '@/components/jobs/JobDetailView';
import PrivateJobDetailView from '@/components/jobs/PrivateJobDetailView';
import JobsHeader from '@/components/jobs/JobsHeader';
import JobsTabs from '@/components/jobs/JobsTabs';
import JobAlertModal from '@/components/JobAlertModal';

const Jobs = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRank, setSelectedRank] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedPrivateJob, setSelectedPrivateJob] = useState<PrivateJob | null>(null);
  const [isJobAlertModalOpen, setIsJobAlertModalOpen] = useState(false);

  // If jobId is provided, show detailed job view
  if (jobId) {
    const job = allGovernmentJobs.find(j => j.exam_id.toString() === jobId);
    if (!job) {
      return <div>Job not found</div>;
    }
    return <JobDetailView job={job} onBack={() => navigate('/jobs')} />;
  }

  // If private job is selected, show private job details
  if (selectedPrivateJob) {
    return <PrivateJobDetailView job={selectedPrivateJob} onBack={() => setSelectedPrivateJob(null)} />;
  }

  // Filter new government jobs
  const filteredNewGovJobs = governmentJobsNew.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || job.category.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesRank = selectedRank === 'all' || job.rank === selectedRank;
    return matchesSearch && matchesCategory && matchesRank;
  });

  // Sort jobs
  const sortedNewGovJobs = [...filteredNewGovJobs].sort((a, b) => {
    if (sortBy === 'featured') {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    }
    if (sortBy === 'deadline') {
      return new Date(a.application_dates.end).getTime() - new Date(b.application_dates.end).getTime();
    }
    if (sortBy === 'posts') {
      return parseInt(b.total_posts.replace(/[^\d]/g, '')) - parseInt(a.total_posts.replace(/[^\d]/g, ''));
    }
    return 0;
  });

  // Get unique categories and other filter options
  const categories = Array.from(new Set(governmentJobsNew.map(job => job.category)));

  // Filter original government jobs for backward compatibility
  const filteredGovJobs = allGovernmentJobs.filter(job => {
    const matchesSearch = job.exam_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.conducting_body.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  const filteredPrivateJobs = privateJobs.filter(job => {
    const matchesSearch = job.job_title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <JobsHeader 
        totalJobs={governmentJobsNew.length}
        nationalJobs={governmentJobsNew.filter(job => job.rank === 'National').length}
        featuredJobs={governmentJobsNew.filter(job => job.featured).length}
        totalCategories={categories.length}
        onOpenJobAlerts={() => setIsJobAlertModalOpen(true)}
      />

      <div className="container mx-auto px-4 py-8">
        <JobFilters
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedRank={selectedRank}
          setSelectedRank={setSelectedRank}
          sortBy={sortBy}
          setSortBy={setSortBy}
          categories={categories}
          resultsCount={sortedNewGovJobs.length}
          totalCount={governmentJobsNew.length}
        />

        <JobsTabs
          sortedNewGovJobs={sortedNewGovJobs}
          filteredGovJobs={filteredGovJobs}
          filteredPrivateJobs={filteredPrivateJobs}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedRank={selectedRank}
          setSelectedRank={setSelectedRank}
          setSelectedPrivateJob={setSelectedPrivateJob}
          governmentJobsNewLength={governmentJobsNew.length}
          allGovernmentJobsLength={allGovernmentJobs.length}
          privateJobsLength={privateJobs.length}
        />

        {/* Back to Home */}
        <div className="mt-8">
          <Button asChild variant="outline">
            <Link to="/">← Back to Home</Link>
          </Button>
        </div>
      </div>

      {/* Job Alert Modal */}
      <JobAlertModal 
        isOpen={isJobAlertModalOpen}
        onOpenChange={setIsJobAlertModalOpen}
      />
    </div>
  );
};

export default Jobs;
