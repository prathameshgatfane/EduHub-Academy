import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { courses, courseCategories } from "@/data/courses";
import { 
  Star, Search, Filter, BookOpen, GraduationCap, Laptop, Award, ShieldCheck, ChevronRight, Users,
  Calculator, FlaskConical, PenTool, Zap, TestTube2, Dna, BarChart3, Briefcase, Globe, Atom, Code2, FileJson
} from "lucide-react";
import { Link } from "react-router-dom";
import { useUser } from "@/context/UserContext";

const categoryIcons = {
  "5th-10th Standard": BookOpen,
  "11th & 12th": Award,
  "Graduation": GraduationCap,
  "Tech Courses": Laptop,
  "All": Filter
};

const courseIcons = {
  Calculator, FlaskConical, PenTool, BookOpen, Zap, TestTube2, Dna, BarChart3,
  GraduationCap, Briefcase, Laptop, Globe, Atom, Code2, FileJson
};

const Courses = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const { searchQuery, setSearchQuery, userType } = useUser();

  // Filtering logic
  const filtered = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory = activeFilter === "All" || course.category === activeFilter;
      const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            course.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-slate-900 pt-44 pb-24 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-edu-blue opacity-10 rounded-full -mr-32 -mt-32 blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-edu-pink opacity-5 rounded-full -ml-32 -mb-32 blur-[100px]"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block bg-white/10 px-6 py-2 rounded-full text-sm font-black text-edu-pink mb-8 backdrop-blur-md border border-white/10 uppercase tracking-[0.3em]"
          >
            Empower Your Career
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-black text-5xl md:text-8xl mb-8 tracking-tighter leading-tight"
          >
            Master New <span className="text-edu-pink">Skills</span>
          </motion.h1>
          <p className="text-slate-400 text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
            Industry-led training designed to bridge the gap between education and high-paying careers.
          </p>
        </div>
      </section>

      {/* Filter and Course Grid */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          
          {/* Header Actions */}
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              {["All", ...courseCategories].map((cat) => {
                const Icon = categoryIcons[cat] || BookOpen;
                return (
                  <button 
                    key={cat} 
                    onClick={() => setActiveFilter(cat)}
                    className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-sm transition-all shadow-sm group ${
                      activeFilter === cat 
                        ? "bg-edu-blue text-white shadow-xl shadow-blue-200 -translate-y-1" 
                        : "bg-white text-slate-500 hover:bg-slate-100 border border-slate-100"
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${activeFilter === cat ? "text-white" : "text-edu-blue"}`} />
                    {cat}
                  </button>
                );
              })}
            </div>
            
            {/* Real-time Search Info */}
            {searchQuery && (
              <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl border border-slate-100 shadow-sm animate-in fade-in slide-in-from-right-10">
                <Search className="w-5 h-5 text-edu-blue" />
                <span className="text-slate-500 font-bold">Showing results for "<span className="text-edu-pink">{searchQuery}</span>"</span>
                <button onClick={() => setSearchQuery("")} className="text-slate-300 hover:text-edu-red-brown font-black ml-2 transition-colors">✕</button>
              </div>
            )}
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            <AnimatePresence mode="popLayout">
              {filtered.map((course, i) => (
                <motion.div 
                  key={course.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="group hover:shadow-3xl transition-all duration-700 border border-slate-100 shadow-xl rounded-[2.5rem] overflow-hidden h-full flex flex-col bg-white">
                    <div className="bg-slate-50 h-52 flex items-center justify-center text-edu-blue group-hover:scale-105 transition-transform duration-700 relative overflow-hidden">
                       <div className="absolute inset-0 bg-edu-blue/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                       {(() => {
                         const Icon = courseIcons[course.icon] || BookOpen;
                         return <Icon className="w-20 h-20 relative z-10" />;
                       })()}
                    </div>
                    
                    <CardContent className="p-10 flex-1 flex flex-col">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white bg-edu-blue px-4 py-2 rounded-xl">
                          {course.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-yellow-500 bg-yellow-50 px-3 py-1.5 rounded-xl border border-yellow-100">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-black">{course.rating}</span>
                        </div>
                      </div>
                      
                      <h3 className="font-heading font-black text-2xl text-slate-900 mb-4 leading-tight group-hover:text-edu-blue transition-colors tracking-tight">
                        {course.title}
                      </h3>
                      <p className="text-slate-500 mb-8 flex-1 text-lg leading-relaxed">
                        {course.description}
                      </p>
                      
                      {/* Stats Section */}
                      <div className="flex items-center justify-between mb-8 pt-6 border-t border-slate-50">
                        <div className="flex items-center gap-2">
                           <Users className="w-4 h-4 text-slate-400" />
                           <span className="text-sm font-bold text-slate-400">{course.students} Joined</span>
                        </div>
                        <div className="flex items-center gap-2">
                           <ShieldCheck className="w-4 h-4 text-edu-blue" />
                           <span className="text-sm font-bold text-slate-400">Certified</span>
                        </div>
                      </div>
                      
                      {/* Price and Action */}
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col">
                           <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Fee</span>
                           <span className="font-black text-3xl text-slate-900">{course.price}</span>
                        </div>
                        <Link to="/contact">
                          <Button 
                            className="bg-edu-pink hover:bg-edu-pink/90 text-white rounded-2xl h-14 px-8 text-lg font-black shadow-xl shadow-pink-200 transition-all hover:scale-105 active:scale-95"
                          >
                            Enroll Now
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Empty State */}
          {filtered.length === 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-40 bg-white rounded-[4rem] shadow-inner border border-slate-100"
            >
              <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8">
                 <Search className="w-12 h-12 text-slate-200" />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">No results found</h3>
              <p className="text-slate-400 text-xl max-w-md mx-auto mb-10">We couldn't find any courses matching your current search or filter criteria.</p>
              <Button onClick={() => {setSearchQuery(""); setActiveFilter("All")}} className="bg-edu-blue rounded-xl h-14 px-10 font-bold">Clear All Filters</Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Trust CTA */}
      <section className="py-32 bg-edu-red-brown text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mt-16 blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Still Unsure Which Path to Choose?</h2>
          <p className="text-white/60 text-2xl mb-12 max-w-2xl mx-auto font-medium">Get a free consultation session with our expert academic counselors today.</p>
          <Link to="/contact">
            <Button className="bg-white text-edu-red-brown hover:bg-edu-pink hover:text-white px-12 py-8 rounded-[2rem] font-black text-2xl shadow-2xl transition-all hover:scale-110">
              Schedule Free Call <ChevronRight className="w-8 h-8 ml-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Courses;