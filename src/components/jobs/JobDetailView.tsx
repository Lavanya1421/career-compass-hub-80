
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { ArrowLeft, Target, Calendar, CheckCircle, BookOpen, Trophy, ExternalLink, FileText } from 'lucide-react';
import { GovernmentJob } from '@/data/governmentJobs';

interface JobDetailViewProps {
  job: GovernmentJob;
  onBack: () => void;
}

const JobDetailView: React.FC<JobDetailViewProps> = ({ job, onBack }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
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
            <Badge variant="outline">{job.level}</Badge>
          </div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            {job.exam_name}
          </h1>
          <p className="text-gray-600 text-lg">{job.conducting_body}</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Exam Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold mb-3">Eligibility</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><strong>Education:</strong> {job.eligibility.education}</li>
                      <li><strong>Age (General):</strong> {job.eligibility.age_limit.general}</li>
                      <li><strong>Age (OBC):</strong> {job.eligibility.age_limit.obc}</li>
                      <li><strong>Age (SC/ST):</strong> {job.eligibility.age_limit.sc_st}</li>
                      <li><strong>Attempts (General):</strong> {job.eligibility.attempts.general}</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-3">Exam Statistics</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li><strong>Total Marks:</strong> {job.summary.total_marks}</li>
                      {job.summary.total_posts && (
                        <li><strong>Total Posts:</strong> {job.summary.total_posts}</li>
                      )}
                      {job.summary.salary_range && (
                        <li><strong>Salary Range:</strong> {job.summary.salary_range}</li>
                      )}
                      <li><strong>Level:</strong> {job.level}</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Important Dates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Important Dates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(job.important_dates).map(([key, date]) => (
                    <div key={key} className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <span className="font-medium capitalize">{key.replace('_', ' ')}</span>
                      <span className="text-blue-600 font-semibold">
                        {new Date(date).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Selection Process */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Selection Process
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {job.selection_process.map((step, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div className="flex-1 p-3 bg-gray-50 rounded-lg">
                        <p className="font-medium">{step}</p>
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
                  <BookOpen className="h-5 w-5" />
                  Detailed Syllabus
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {job.syllabus.prelims && (
                    <AccordionItem value="prelims">
                      <AccordionTrigger>Preliminary Examination</AccordionTrigger>
                      <AccordionContent>
                        {job.syllabus.prelims.paper_1 && (
                          <div className="mb-4">
                            <h4 className="font-semibold mb-2">Paper 1 - General Studies</h4>
                            <ul className="space-y-1 text-sm text-gray-600">
                              {job.syllabus.prelims.paper_1.map((topic, index) => (
                                <li key={index}>• {topic}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {job.syllabus.prelims.paper_2_csat && (
                          <div>
                            <h4 className="font-semibold mb-2">Paper 2 - CSAT</h4>
                            <ul className="space-y-1 text-sm text-gray-600">
                              {job.syllabus.prelims.paper_2_csat.map((topic, index) => (
                                <li key={index}>• {topic}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {job.syllabus.prelims.subjects && (
                          <div>
                            <h4 className="font-semibold mb-2">Subjects</h4>
                            <ul className="space-y-1 text-sm text-gray-600">
                              {job.syllabus.prelims.subjects.map((subject, index) => (
                                <li key={index}>• {subject}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  )}

                  {job.syllabus.mains && (
                    <AccordionItem value="mains">
                      <AccordionTrigger>Main Examination</AccordionTrigger>
                      <AccordionContent>
                        {job.syllabus.mains.general_studies && (
                          <div className="space-y-4">
                            {Object.entries(job.syllabus.mains.general_studies).map(([paper, topics]) => (
                              <div key={paper}>
                                <h4 className="font-semibold mb-2">{paper.toUpperCase()}</h4>
                                <ul className="space-y-1 text-sm text-gray-600">
                                  {topics.map((topic: string, index: number) => (
                                    <li key={index}>• {topic}</li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                        {job.syllabus.mains.optional_subjects && (
                          <div className="mt-4">
                            <h4 className="font-semibold mb-2">Optional Subjects</h4>
                            <div className="grid grid-cols-2 gap-2">
                              {job.syllabus.mains.optional_subjects.map((subject, index) => (
                                <Badge key={index} variant="outline" className="justify-start">
                                  {subject}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                      </AccordionContent>
                    </AccordionItem>
                  )}

                  {job.syllabus.written_exam && (
                    <AccordionItem value="written">
                      <AccordionTrigger>Written Examination</AccordionTrigger>
                      <AccordionContent>
                        <ul className="space-y-1 text-sm text-gray-600">
                          {job.syllabus.written_exam.map((subject, index) => (
                            <li key={index}>• {subject}</li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  )}
                </Accordion>
              </CardContent>
            </Card>

            {/* Services Allotted */}
            {job.services_allotted_after_selection && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5" />
                    Services After Selection
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3">Top Services</h4>
                      <div className="space-y-3">
                        {job.services_allotted_after_selection.top_services.map((service, index) => (
                          <div key={index} className="p-4 bg-blue-50 rounded-lg">
                            <h5 className="font-medium text-blue-700">{service.service_name}</h5>
                            <p className="text-sm text-gray-600 mb-1">Cadre: {service.cadre}</p>
                            <p className="text-sm text-gray-600">{service.responsibility}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Other Services</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {job.services_allotted_after_selection.other_services.map((service, index) => (
                          <Badge key={index} variant="outline" className="justify-start">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Preparation Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Preparation Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {job.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{tip}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full" asChild>
                  <a href={job.external_links.official_website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Official Website
                  </a>
                </Button>
                {job.external_links.previous_papers && (
                  <Button variant="outline" className="w-full" asChild>
                    <a href={job.external_links.previous_papers} target="_blank" rel="noopener noreferrer">
                      <FileText className="h-4 w-4 mr-2" />
                      Previous Papers
                    </a>
                  </Button>
                )}
                {job.external_links.official_syllabus_pdf && (
                  <Button variant="outline" className="w-full" asChild>
                    <a href={job.external_links.official_syllabus_pdf} target="_blank" rel="noopener noreferrer">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Syllabus PDF
                    </a>
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Resources */}
            <Card>
              <CardHeader>
                <CardTitle>Study Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {job.resources.ncert_books && (
                  <div>
                    <h4 className="font-medium mb-2">NCERT Books</h4>
                    <p className="text-sm text-gray-600">{job.resources.ncert_books}</p>
                  </div>
                )}
                
                <div>
                  <h4 className="font-medium mb-2">Standard Books</h4>
                  <ul className="space-y-1 text-sm text-gray-600">
                    {Object.entries(job.resources.standard_books).map(([subject, book]) => (
                      <li key={subject}>
                        <strong>{subject}:</strong> {book}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-medium mb-2">YouTube Channels</h4>
                  <div className="flex flex-wrap gap-1">
                    {job.resources.youtube_channels.map((channel, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {channel}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-2">Current Affairs</h4>
                  <div className="flex flex-wrap gap-1">
                    {job.resources.current_affairs.map((source, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {source}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tags */}
            <Card>
              <CardHeader>
                <CardTitle>Tags</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tag.replace('_', ' ')}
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

export default JobDetailView;
