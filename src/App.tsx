
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { Suspense, lazy, useEffect } from "react";
import { createOptimizedQueryClient, performanceUtils } from "@/lib/performance";

// Lazy load large components to reduce initial bundle size
const Index = lazy(() => import("./pages/Index"));
const Jobs = lazy(() => import("./pages/Jobs"));
const Careers = lazy(() => import("./pages/Careers"));
const ElitePrograms = lazy(() => import("./pages/ElitePrograms"));
const EliteProgramDetails = lazy(() => import("./pages/EliteProgramDetails"));
const CareerDetails = lazy(() => import("./pages/CareerDetails"));
const ScholarshipDetails = lazy(() => import("./pages/ScholarshipDetails"));
const ResumeBuilder = lazy(() => import("./pages/ResumeBuilder"));
const TechBlog = lazy(() => import("./pages/TechBlog"));
const Scholarships = lazy(() => import("./pages/Scholarships"));
const Exams = lazy(() => import("./pages/Exams"));
const AICoach = lazy(() => import("./pages/AICoach"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Create optimized QueryClient instance
const queryClient = createOptimizedQueryClient();

// Loading component for Suspense fallback
const LoadingSpinner = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
  </div>
);

const App = () => {
  useEffect(() => {
    // Initialize performance monitoring
    performanceUtils.monitorBundleLoad();
    performanceUtils.reportWebVitals();
    performanceUtils.lazyLoadImages();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense fallback={<LoadingSpinner />}>
              <Routes>
                <Route path="/" element={<Index />} />
                <Route path="/jobs" element={<Jobs />} />
                <Route path="/jobs/:jobId" element={<Jobs />} />
                <Route path="/careers" element={<Careers />} />
                <Route path="/careers/:careerId" element={<CareerDetails />} />
                <Route path="/elite-programs" element={<ElitePrograms />} />
                <Route path="/elite-programs/:programId" element={<EliteProgramDetails />} />
                <Route path="/scholarships" element={<Scholarships />} />
                <Route path="/scholarships/:scholarshipId" element={<ScholarshipDetails />} />
                <Route path="/resume-builder" element={<ResumeBuilder />} />
                <Route path="/tech-blog" element={<TechBlog />} />
                <Route path="/exams" element={<Exams />} />
                <Route path="/ai-coach" element={<AICoach />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default App;
