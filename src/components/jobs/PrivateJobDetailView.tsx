
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { PrivateJob } from '@/data/privateJobs';

interface PrivateJobDetailViewProps {
  job: PrivateJob;
  onBack: () => void;
}

const PrivateJobDetailView: React.FC<PrivateJobDetailViewProps> = ({ job, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="container mx-auto px-4 py-6">
          <Button variant="ghost" onClick={onBack} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Jobs
          </Button>
          <div className="flex items-center gap-3 mb-4">
            <Badge variant="secondary" className="bg-green-100 text-green-700">
              Rank #{job.rank}
            </Badge>
            <Badge variant="outline">{job.category}</Badge>
            <Badge className={`${job.market_demand.demand_level === 'High' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
              {job.market_demand.demand_level} Demand
            </Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {job.job_title}
          </h1>
          <p className="text-gray-600 text-lg">{job.company_type} • {job.subcategory}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Job Overview */}
            <Card>
              <CardHeader>
                <CardTitle>Job Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{job.job_description}</p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Basic Information</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><strong>Experience Level:</strong> {job.experience_level}</li>
                      <li><strong>Salary Range:</strong> {job.salary_range}</li>
                      <li><strong>Category:</strong> {job.category}</li>
                      <li><strong>Market Demand:</strong> {job.market_demand.demand_level}</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Growth Prospects</h4>
                    <p className="text-sm text-gray-600">{job.market_demand.growth_prospects}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Skills Required */}
            <Card>
              <CardHeader>
                <CardTitle>Skills Required</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {job.skills_required.map((skill, index) => (
                    <Badge key={index} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle>Key Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.responsibilities.map((resp, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{resp}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Career Growth */}
            <Card>
              <CardHeader>
                <CardTitle>Career Progression</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Career Path</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.career_growth.progression_path.map((step, index) => (
                        <div key={index} className="flex items-center">
                          <Badge variant="outline">{step}</Badge>
                          {index < job.career_growth.progression_path.length - 1 && (
                            <span className="mx-2 text-gray-400">→</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Skills to Develop</h4>
                    <div className="flex flex-wrap gap-2">
                      {job.career_growth.skills_to_develop.map((skill, index) => (
                        <Badge key={index} variant="secondary">{skill}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Application Process */}
            <Card>
              <CardHeader>
                <CardTitle>How to Apply</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium mb-2">Where to Apply</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {job.application_process.where_to_apply.map((platform, index) => (
                      <li key={index}>• {platform}</li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-medium mb-2">Top Hiring Companies</h4>
                  <div className="flex flex-wrap gap-1">
                    {job.application_process.hiring_companies.map((company, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {company}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Application Tips</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {job.application_process.application_tips.map((tip, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-3 w-3 text-green-500 mt-1 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Market Trends */}
            <Card>
              <CardHeader>
                <CardTitle>Industry Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {job.market_demand.industry_trends.map((trend, index) => (
                    <Badge key={index} variant="secondary" className="mr-2 mb-2">
                      {trend}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivateJobDetailView;
