
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Users, Building, FileText, BookOpen, Trophy, Bot, Sparkles, Target, TrendingUp, Award, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import MobileNavigation from "@/components/MobileNavigation";
import DesktopNavigation from "@/components/DesktopNavigation";
import JobCarousel from "@/components/JobCarousel";
import CountUpAnimation from "@/components/CountUpAnimation";
import Logo from "@/components/Logo";

const Index = () => {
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

      {/* Hero Section with Carousel */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto mb-12">
          <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
            Your Complete Career Guidance Platform
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Navigate Your Career Journey with Confidence
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Discover 50+ government job opportunities, build professional resumes, explore career paths, 
            and access elite fresher programs - all in one comprehensive platform.
          </p>
        </div>
        
        <JobCarousel />
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Everything You Need for Career Success</h2>
          <p className="text-gray-600 text-lg">Comprehensive tools and resources to guide your career journey</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Government Jobs */}
          <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Building className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-xl group-hover:text-green-600 transition-colors">
                Government Jobs
              </CardTitle>
              <CardDescription>
                50+ detailed government job opportunities with complete analysis
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>• UPSC Civil Services detailed breakdown</li>
                <li>• SSC CGL, Banking PO comprehensive guides</li>
                <li>• Selection process & syllabus analysis</li>
                <li>• Service allocation details & tips</li>
              </ul>
              <Button className="w-full group-hover:bg-green-600" asChild>
                <Link to="/jobs">
                  Explore Jobs <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Elite Fresher Programs */}
          <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
            <CardHeader>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Sparkles className="h-6 w-6 text-purple-600" />
              </div>
              <CardTitle className="text-xl group-hover:text-purple-600 transition-colors">
                Elite Fresher Programs
              </CardTitle>
              <CardDescription>
                30+ premium hiring programs for fresh graduates in India
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>• HCL Elite Cadre, TCS Digital, Wipro Turbo</li>
                <li>• Google Summer of Code, Microsoft Engage</li>
                <li>• Complete eligibility & selection details</li>
                <li>• Salary packages in ₹ (Indian Rupees)</li>
              </ul>
              <Button className="w-full group-hover:bg-purple-600" asChild>
                <Link to="/elite-programs">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Explore Programs
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Resume Builder */}
          <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <FileText className="h-6 w-6 text-indigo-600" />
              </div>
              <CardTitle className="text-xl group-hover:text-indigo-600 transition-colors">
                Resume Builder
              </CardTitle>
              <CardDescription>
                Create professional resumes with multiple design templates
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>• ATS-Friendly, Modern & Minimal designs</li>
                <li>• Real-time preview & live editing</li>
                <li>• PDF export & save functionality</li>
                <li>• Step-by-step guided process</li>
              </ul>
              <Button className="w-full group-hover:bg-indigo-600" asChild>
                <Link to="/resume-builder">
                  Build Resume <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Tech & AI Blog */}
          <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <CardTitle className="text-xl group-hover:text-blue-600 transition-colors">
                Tech & AI Hub
              </CardTitle>
              <CardDescription>
                Discover 20+ latest AI tools and technology trends
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>• GPT-4o, Claude, Sora & more tools</li>
                <li>• Filterable by category & use case</li>
                <li>• Latest tech news & insights</li>
                <li>• Future career trend analysis</li>
              </ul>
              <Button className="w-full group-hover:bg-blue-600" asChild>
                <Link to="/tech-blog">
                  Explore Tools <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Career Paths */}
          <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg">
            <CardHeader>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="h-6 w-6 text-orange-600" />
              </div>
              <CardTitle className="text-xl group-hover:text-orange-600 transition-colors">
                Career Exploration
              </CardTitle>
              <CardDescription>
                Discover diverse career paths across different streams
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>• Engineering, Commerce, Arts streams</li>
                <li>• Salary ranges & growth prospects</li>
                <li>• Required skills & qualifications</li>
                <li>• Career roadmaps & guidance</li>
              </ul>
              <Button className="w-full group-hover:bg-orange-600" asChild>
                <Link to="/careers">
                  Explore Careers <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* AI Coach */}
          <Card className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-0 shadow-lg bg-gradient-to-br from-rose-50 to-pink-50">
            <CardHeader>
              <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center mb-4">
                <Bot className="h-6 w-6 text-rose-600" />
              </div>
              <CardTitle className="text-xl group-hover:text-rose-600 transition-colors">
                AI Career Coach
              </CardTitle>
              <CardDescription>
                Get personalized career guidance powered by AI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-600 mb-4">
                <li>• Personalized career recommendations</li>
                <li>• Skill gap analysis & suggestions</li>
                <li>• Interview preparation assistance</li>
                <li>• 24/7 career guidance support</li>
              </ul>
              <Button className="w-full group-hover:bg-rose-600" asChild>
                <Link to="/ai-coach">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Try AI Coach
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section with Count-Up Animation */}
      <section className="bg-white/60 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-16">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-blue-600">
                <CountUpAnimation end={50} suffix="+" />
              </div>
              <div className="text-gray-600">Government Jobs Detailed</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-purple-600">
                <CountUpAnimation end={30} suffix="+" />
              </div>
              <div className="text-gray-600">Elite Fresher Programs</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-green-600">
                <CountUpAnimation end={3} suffix="+" />
              </div>
              <div className="text-gray-600">Resume Templates</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-orange-600">24/7</div>
              <div className="text-gray-600">AI Career Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Shape Your Future?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of students who are already building successful careers with our platform
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" variant="secondary" className="shadow-lg" asChild>
              <Link to="/elite-programs">
                <Sparkles className="h-5 w-5 mr-2" />
                Explore Elite Programs
              </Link>
            </Button>
            <Button size="lg" variant="secondary" className="shadow-lg" asChild>
              <Link to="/dashboard">
                <Award className="h-5 w-5 mr-2" />
                Go to Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                  <Target className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">InnoTechAdhitha</h3>
              </div>
              <p className="text-gray-400 mb-4">
                Your comprehensive platform for career guidance, government jobs, and professional development.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/careers" className="hover:text-white transition-colors">Career Paths</Link></li>
                <li><Link to="/jobs" className="hover:text-white transition-colors">Government Jobs</Link></li>
                <li><Link to="/elite-programs" className="hover:text-white transition-colors">Elite Programs</Link></li>
                <li><Link to="/scholarships" className="hover:text-white transition-colors">Scholarships</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Tools</h4>
              <ul className="space-y-2 text-gray-400">
                <li><Link to="/resume-builder" className="hover:text-white transition-colors">Resume Builder</Link></li>
                <li><Link to="/tech-blog" className="hover:text-white transition-colors">Tech & AI Hub</Link></li>
                <li><Link to="/ai-coach" className="hover:text-white transition-colors">AI Career Coach</Link></li>
                <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 InnoTechAdhitha. Built with ❤️ for your success.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
