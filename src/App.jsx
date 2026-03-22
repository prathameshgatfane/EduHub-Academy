import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserProvider } from "@/context/UserContext";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import Home from "@/pages/Home";
import About from "@/pages/About";
import Placements from "@/pages/Placements";
import Gallery from "@/pages/Gallery";
import Courses from "@/pages/Courses";
import KnowledgeHub from "@/pages/KnowledgeHub";
import Contact from "@/pages/Contact";
import StudentLogin from "@/pages/StudentLogin";
import Admin from "@/pages/Admin";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <UserProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        {/* ✅ UPDATED ROUTER */}
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Navbar />

          <main className="min-h-screen">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/placements" element={<Placements />} />
              <Route path="/companies" element={<Navigate to="/placements" replace />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/knowledge-hub" element={<KnowledgeHub />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/student-login" element={<StudentLogin />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>

          <Footer />
        </BrowserRouter>

      </TooltipProvider>
    </UserProvider>
  </QueryClientProvider>
);

export default App;