import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Placements from "./pages/Placements";
import InterviewDomain from "./pages/InterviewDomain";
import InterviewSession from "./pages/InterviewSession";
import Practice from "./pages/Practice";
import AptitudePractice from "./pages/AptitudePractice";
import SpeakingPractice from "./pages/SpeakingPractice";
import WritingPractice from "./pages/WritingPractice";
import RevisionCards from "./pages/RevisionCards";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/placements" element={<Placements />} />
          <Route path="/placements/interview/:domainId" element={<InterviewDomain />} />
          <Route path="/placements/interview/:domainId/:type" element={<InterviewSession />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/practice/aptitude" element={<AptitudePractice />} />
          <Route path="/practice/speaking" element={<SpeakingPractice />} />
          <Route path="/practice/writing" element={<WritingPractice />} />
          <Route path="/practice/revision" element={<RevisionCards />} />
          <Route path="/dashboard" element={<Dashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
