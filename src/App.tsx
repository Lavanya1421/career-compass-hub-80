
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/contexts/ThemeContext";
import Index from "./pages/Index";
import Jobs from "./pages/Jobs";
import Careers from "./pages/Careers";
import ElitePrograms from "./pages/ElitePrograms";
import EliteProgramDetails from "./pages/EliteProgramDetails";
import CareerDetails from "./pages/CareerDetails";
import ScholarshipDetails from "./pages/ScholarshipDetails";
import ResumeBuilder from "./pages/ResumeBuilder";
import TechBlog from "./pages/TechBlog";
import Scholarships from "./pages/Scholarships";
import Exams from "./pages/Exams";
import AICoach from "./pages/AICoach";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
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
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
