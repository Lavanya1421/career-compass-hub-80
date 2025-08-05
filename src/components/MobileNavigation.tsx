
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Home, Building, FileText, Users, BookOpen, Trophy, Briefcase, Bot, LayoutDashboard, Sparkles } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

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

const MobileNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    {
      name: 'Home',
      href: '/',
      icon: Home
    },
    {
      name: 'Careers',
      href: '/careers',
      icon: Users
    },
    {
      name: 'Government Jobs',
      href: '/jobs',
      icon: Building
    },
    {
      name: 'Elite Programs',
      href: '/elite-programs',
      icon: Sparkles
    },
    {
      name: 'Resume Builder',
      href: '/resume-builder',
      icon: FileText
    },
    {
      name: 'Tech & AI Blog',
      href: '/tech-blog',
      icon: BookOpen
    },
    {
      name: 'Scholarships',
      href: '/scholarships',
      icon: Trophy
    },
    {
      name: 'Exams',
      href: '/exams',
      icon: Briefcase
    },
    {
      name: 'AI Coach',
      href: '/ai-coach',
      icon: Bot
    },
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard
    }
  ];

  const isActivePath = (path: string) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex items-center gap-2 md:hidden">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-80 bg-background/95 backdrop-blur-md">
          <div className="flex flex-col h-full">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  InnoTech Adhitha
                </h2>
                <p className="text-sm text-muted-foreground">Your career guidance platform</p>
              </div>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 py-6">
              <div className="space-y-2 px-4">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = isActivePath(item.href);
                  
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        isActive
                          ? 'bg-blue-100 text-blue-700 shadow-sm'
                          : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${isActive ? 'text-blue-600' : 'text-muted-foreground'}`} />
                      <span className="font-medium">{item.name}</span>
                      {isActive && (
                        <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full"></div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Footer */}
            <div className="p-4 border-t border-border">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border">
                <h3 className="font-semibold text-foreground mb-1">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  Get personalized career guidance
                </p>
                <Button size="sm" className="w-full" asChild>
                  <Link to="/ai-coach" onClick={() => setIsOpen(false)}>
                    <Bot className="h-4 w-4 mr-2" />
                    Try AI Coach
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileNavigation;
