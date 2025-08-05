import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bell, Bookmark, FileText, Calendar, Star, TrendingUp, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import CountUpAnimation from '@/components/CountUpAnimation';
import MyJobAlerts from '@/components/MyJobAlerts';
import JobAlertModal from '@/components/JobAlertModal';

const Dashboard = () => {
  const [isJobAlertModalOpen, setIsJobAlertModalOpen] = useState(false);
  const [aiCoachProgress, setAiCoachProgress] = useState({
    vocabulary: 65,
    speaking: 40,
    writing: 55,
    interview: 30
  });

  // Load AI Coach progress from localStorage on component mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('aiCoachProgress');
    if (savedProgress) {
      try {
        setAiCoachProgress(JSON.parse(savedProgress));
      } catch (error) {
        console.error('Error loading AI Coach progress:', error);
      }
    }
  }, []);

  // Listen for progress updates
  useEffect(() => {
    const handleStorageChange = () => {
      const savedProgress = localStorage.getItem('aiCoachProgress');
      if (savedProgress) {
        try {
          setAiCoachProgress(JSON.parse(savedProgress));
        } catch (error) {
          console.error('Error loading AI Coach progress:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const savedJobs = [
    { id: 1, title: "Software Engineer", company: "Tech Corp", deadline: "Every year August (Expected)", type: "Private" },
    { id: 2, title: "UPSC Civil Services", organization: "UPSC", deadline: "Every year July (Expected)", type: "Government" }
  ];

  const savedScholarships = [
    { id: 1, title: "National Merit Scholarship", amount: "₹12,000/year", deadline: "Every year September (Expected)" },
    { id: 2, title: "Inspire Scholarship", amount: "₹80,000/year", deadline: "Every year October (Expected)" }
  ];

  const recentActivity = [
    { action: "Viewed", item: "Data Scientist Career Path", time: "2 hours ago" },
    { action: "Saved", item: "Banking PO Job", time: "1 day ago" },
    { action: "Completed", item: "Vocabulary Challenge", time: "2 days ago" },
    { action: "Downloaded", item: "Resume Template", time: "3 days ago" }
  ];

  const upcomingDeadlines = [
    { title: "UPSC Civil Services Application", date: "Every year July (Expected)", days: 15 },
    { title: "National Merit Scholarship", date: "Every year September (Expected)", days: 75 },
    { title: "Banking PO Exam", date: "Every year December (Expected)", days: 135 }
  ];

  const overallAiProgress = Math.round((aiCoachProgress.vocabulary + aiCoachProgress.speaking + aiCoachProgress.writing + aiCoachProgress.interview) / 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-blue-950/20 dark:to-purple-950/20">
      {/* Header */}
      <div className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-blue-100 dark:border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Welcome back to InnoTech Adhitha!
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-lg">Track your progress and manage your career journey</p>
            </div>
            <div className="flex gap-3">
              <Button 
                onClick={() => setIsJobAlertModalOpen(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                <Bell className="h-4 w-4 mr-2" />
                🔔 Get Job Alerts
              </Button>
              <Button variant="outline">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Stats with Count Up Animation */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100">Saved Jobs</p>
                  <p className="text-3xl font-bold">
                    <CountUpAnimation end={12} />
                  </p>
                </div>
                <Bookmark className="h-8 w-8 text-blue-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100">Applications</p>
                  <p className="text-3xl font-bold">
                    <CountUpAnimation end={8} />
                  </p>
                </div>
                <FileText className="h-8 w-8 text-green-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100">AI Coach Progress</p>
                  <p className="text-3xl font-bold">
                    <CountUpAnimation end={overallAiProgress} suffix="%" />
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-purple-200" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100">Achievements</p>
                  <p className="text-3xl font-bold">
                    <CountUpAnimation end={15} />
                  </p>
                </div>
                <Award className="h-8 w-8 text-orange-200" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="saved" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="saved">Saved Items</TabsTrigger>
                <TabsTrigger value="applications">Applications</TabsTrigger>
                <TabsTrigger value="activity">Recent Activity</TabsTrigger>
              </TabsList>

              <TabsContent value="saved" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Bookmark className="h-5 w-5" />
                      Saved Jobs
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {savedJobs.map((job) => (
                        <div key={job.id} className="flex justify-between items-center p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div>
                            <h3 className="font-semibold">{job.title}</h3>
                            <p className="text-gray-600 dark:text-gray-300">{job.company || job.organization}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge variant={job.type === 'Government' ? 'default' : 'secondary'}>
                                {job.type}
                              </Badge>
                              <span className="text-sm text-blue-600 dark:text-blue-400">Notification: {job.deadline}</span>
                            </div>
                          </div>
                          <Button size="sm">View Details</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Star className="h-5 w-5" />
                      Saved Scholarships
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {savedScholarships.map((scholarship) => (
                        <div key={scholarship.id} className="flex justify-between items-center p-4 border rounded-lg hover:shadow-md transition-shadow">
                          <div>
                            <h3 className="font-semibold">{scholarship.title}</h3>
                            <p className="text-gray-600 dark:text-gray-300">{scholarship.amount}</p>
                            <span className="text-sm text-blue-600 dark:text-blue-400">Deadline: {scholarship.deadline}</span>
                          </div>
                          <Button size="sm">Apply Now</Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="applications" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Application Status</CardTitle>
                    <CardDescription>Track your job and scholarship applications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                          <h3 className="font-semibold">Software Engineer - TechCorp</h3>
                          <p className="text-gray-600 dark:text-gray-300">Applied 5 days ago</p>
                        </div>
                        <Badge variant="outline" className="text-yellow-600 border-yellow-600">
                          Under Review
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                          <h3 className="font-semibold">National Merit Scholarship</h3>
                          <p className="text-gray-600 dark:text-gray-300">Applied 10 days ago</p>
                        </div>
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          Approved
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                          <h3 className="font-semibold">Data Analyst - StartupXYZ</h3>
                          <p className="text-gray-600 dark:text-gray-300">Applied 2 weeks ago</p>
                        </div>
                        <Badge variant="outline" className="text-blue-600 border-blue-600">
                          Interview Scheduled
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="activity" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Your latest actions on the platform</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivity.map((activity, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 border-l-4 border-blue-200">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          <div>
                            <p><span className="font-medium">{activity.action}</span> {activity.item}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{activity.time}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* My Job Alerts Section */}
            <MyJobAlerts onOpenJobAlerts={() => setIsJobAlertModalOpen(true)} />

            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Upcoming Deadlines
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {upcomingDeadlines.map((deadline, index) => (
                    <div key={index} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <h4 className="font-medium text-sm">{deadline.title}</h4>
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-xs text-gray-600 dark:text-gray-400">{deadline.date}</span>
                        <Badge variant="outline" className="text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          Expected
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Calendar className="h-4 w-4 mr-2" />
                  View Calendar
                </Button>
              </CardContent>
            </Card>

            {/* AI Coach Progress - Updated with dynamic data */}
            <Card>
              <CardHeader>
                <CardTitle>AI Coach Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Speaking</span>
                      <span className="text-sm">{aiCoachProgress.speaking}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                        style={{width: `${aiCoachProgress.speaking}%`}}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Vocabulary</span>
                      <span className="text-sm">{aiCoachProgress.vocabulary}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-green-600 h-2 rounded-full transition-all duration-500" 
                        style={{width: `${aiCoachProgress.vocabulary}%`}}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Writing</span>
                      <span className="text-sm">{aiCoachProgress.writing}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-purple-600 h-2 rounded-full transition-all duration-500" 
                        style={{width: `${aiCoachProgress.writing}%`}}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm">Interview</span>
                      <span className="text-sm">{aiCoachProgress.interview}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div 
                        className="bg-orange-600 h-2 rounded-full transition-all duration-500" 
                        style={{width: `${aiCoachProgress.interview}%`}}
                      ></div>
                    </div>
                  </div>
                </div>
                <Button asChild className="w-full mt-4">
                  <Link to="/ai-coach">Continue Learning</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link to="/resume-builder">
                    <FileText className="h-4 w-4 mr-2" />
                    Build Resume
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link to="/jobs">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Browse Jobs
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full justify-start">
                  <Link to="/scholarships">
                    <Star className="h-4 w-4 mr-2" />
                    Find Scholarships
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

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

export default Dashboard;
