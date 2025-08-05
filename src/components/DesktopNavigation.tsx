
import React from 'react';
import { Button } from '@/components/ui/button';
import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger } from '@/components/ui/navigation-menu';
import { 
  Home, 
  Building, 
  FileText, 
  Users, 
  BookOpen, 
  Trophy, 
  Briefcase, 
  Bot, 
  LayoutDashboard, 
  Sparkles,
  User,
  PenTool,
  GraduationCap
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import ThemeToggle from './ThemeToggle';

// Preload functions for route components
const preloadRoutes = {
  jobs: () => import('../pages/Jobs'),
  careers: () => import('../pages/Careers'),
  'elite-programs': () => import('../pages/ElitePrograms'),
  scholarships: () => import('../pages/Scholarships'),
  'resume-builder': () => import('../pages/ResumeBuilder'),
  'tech-blog': () => import('../pages/TechBlog'),
  exams: () => import('../pages/Exams'),
  'ai-coach': () => import('../pages/AICoach'),
  dashboard: () => import('../pages/Dashboard'),
} as const;

const handlePreload = (route: keyof typeof preloadRoutes) => {
  preloadRoutes[route]().catch(() => {
    // Silently handle preload errors
  });
};

const DesktopNavigation = () => {
  const location = useLocation();

  const isActivePath = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="hidden md:flex items-center space-x-6">
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Explore Careers</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-3 p-6 w-[400px]">
                <div className="grid gap-3">
                  <Link
                    to="/careers"
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                  >
                    <Users className="h-5 w-5 text-blue-600" />
                    <div>
                      <div className="font-medium">Career Paths</div>
                      <div className="text-sm text-muted-foreground">
                        Explore different career options
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/jobs"
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                  >
                    <Building className="h-5 w-5 text-green-600" />
                    <div>
                      <div className="font-medium">Government Jobs</div>
                      <div className="text-sm text-muted-foreground">
                        50+ detailed job opportunities
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/elite-programs"
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                  >
                    <Sparkles className="h-5 w-5 text-purple-600" />
                    <div>
                      <div className="font-medium">Elite Programs</div>
                      <div className="text-sm text-muted-foreground">
                        Premium fresher opportunities
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/scholarships"
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                  >
                    <Trophy className="h-5 w-5 text-yellow-600" />
                    <div>
                      <div className="font-medium">Scholarships</div>
                      <div className="text-sm text-muted-foreground">
                        Financial aid opportunities
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger>Tools & Resources</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="grid gap-3 p-6 w-[400px]">
                <div className="grid gap-3">
                  <Link
                    to="/resume-builder"
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                  >
                    <FileText className="h-5 w-5 text-purple-600" />
                    <div>
                      <div className="font-medium">Resume Builder</div>
                      <div className="text-sm text-muted-foreground">
                        Create professional resumes
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/tech-blog"
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                  >
                    <BookOpen className="h-5 w-5 text-indigo-600" />
                    <div>
                      <div className="font-medium">Tech & AI Blog</div>
                      <div className="text-sm text-muted-foreground">
                        Latest AI tools and trends
                      </div>
                    </div>
                  </Link>
                  <Link
                    to="/ai-coach"
                    className="flex items-center gap-3 p-3 rounded-md hover:bg-accent transition-colors"
                  >
                    <Bot className="h-5 w-5 text-rose-600" />
                    <div>
                      <div className="font-medium">AI Career Coach</div>
                      <div className="text-sm text-muted-foreground">
                        Personalized guidance
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <Button variant="ghost" asChild>
              <Link to="/exams">
                <Briefcase className="h-4 w-4 mr-2" />
                Exams
              </Link>
            </Button>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <div className="flex items-center space-x-2">
        <Button variant="outline" asChild>
          <Link to="/dashboard">
            <LayoutDashboard className="h-4 w-4 mr-2" />
            Dashboard
          </Link>
        </Button>
        <Button asChild>
          <Link to="/ai-coach">
            <Sparkles className="h-4 w-4 mr-2" />
            Try AI Coach
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default DesktopNavigation;
