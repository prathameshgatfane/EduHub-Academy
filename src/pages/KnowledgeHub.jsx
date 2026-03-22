import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { knowledgeHubResources } from "@/data/courses";
import { Download, FileText, Search, BookOpen, GraduationCap, Laptop, Award, ShieldCheck, ChevronRight } from "lucide-react";

const categoryIcons = {
  "5th-10th": BookOpen,
  "11th-12th": Award,
  "Tech": Laptop,
  "Graduation": GraduationCap,
  "CET": ShieldCheck
};

const KnowledgeHub = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", ...Array.from(new Set(knowledgeHubResources.map(r => r.category)))];

  const filtered = useMemo(() => {
    return knowledgeHubResources.filter(r => {
      const matchesFilter = activeFilter === "All" || r.category === activeFilter;
      const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="bg-white min-h-screen">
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
            Learning Resources
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-black text-5xl md:text-8xl mb-8 tracking-tighter leading-tight"
          >
            Knowledge <span className="text-edu-pink">Hub</span>
          </motion.h1>
          <p className="text-slate-400 text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
            Free premium study materials, notes, and practice papers to boost your academic journey.
          </p>
        </div>
      </section>

      {/* Resource Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          
          {/* Filter & Search Bar */}
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 mb-16">
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              {categories.map(cat => {
                const Icon = categoryIcons[cat] || FileText;
                return (
                  <button 
                    key={cat} 
                    onClick={() => setActiveFilter(cat)}
                    className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-sm transition-all shadow-sm ${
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

            <div className="relative w-full lg:max-w-md group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-edu-blue transition-colors" />
              <input 
                type="text"
                placeholder="Search resources..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white border border-slate-100 rounded-2xl py-5 pl-14 pr-6 text-slate-900 shadow-sm focus:ring-4 focus:ring-edu-blue/5 outline-none transition-all font-medium"
              />
            </div>
          </div>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((r, i) => (
                <motion.div 
                  key={r.id} 
                  layout
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="p-8 border border-slate-50 shadow-xl rounded-[2.5rem] hover:shadow-2xl transition-all duration-500 bg-white h-full flex flex-col group">
                    <div className="flex items-start gap-4 mb-8">
                      <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-edu-blue shrink-0 group-hover:bg-edu-blue group-hover:text-white transition-colors duration-500 shadow-inner">
                        <FileText className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-heading font-black text-xl text-slate-900 group-hover:text-edu-blue transition-colors leading-tight mb-2">
                          {r.title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          <span className="text-[10px] font-black uppercase tracking-widest text-edu-pink bg-pink-50 px-2 py-1 rounded-lg">
                            {r.category}
                          </span>
                          <span className="text-[10px] font-black uppercase tracking-widest text-blue-400 bg-blue-50 px-2 py-1 rounded-lg">
                            {r.size}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-sm text-slate-400 mb-8 mt-auto font-bold uppercase tracking-wider">
                      <ShieldCheck className="w-4 h-4 text-green-400" />
                      <span>Verified Content</span>
                    </div>

                    <Button 
                      className="w-full h-14 bg-edu-blue hover:bg-edu-blue/90 text-white rounded-xl font-black text-lg shadow-lg shadow-blue-100 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3"
                      onClick={() => alert(`Accessing: ${r.title}. This will open the PDF viewer.`)}
                    >
                      <Download className="w-5 h-5" /> Download Free
                    </Button>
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
                 <FileText className="w-12 h-12 text-slate-200" />
              </div>
              <h3 className="text-3xl font-black text-slate-900 mb-4">No resources found</h3>
              <p className="text-slate-400 text-xl max-w-md mx-auto mb-10">Try adjusting your search or category filters to find what you're looking for.</p>
              <Button onClick={() => {setSearchQuery(""); setActiveFilter("All")}} className="bg-edu-blue rounded-xl h-14 px-10 font-bold">Show All Resources</Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Contribute CTA */}
      <section className="py-32 bg-edu-pink text-white text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Have Resources to Share?</h2>
          <p className="text-white/60 text-2xl mb-12 max-w-2xl mx-auto font-medium">Contribute your notes and help thousands of students across the country.</p>
          <Button className="bg-white text-edu-pink hover:bg-slate-900 hover:text-white px-12 py-8 rounded-[2rem] font-black text-2xl shadow-2xl transition-all hover:scale-110">
            Contribute Now <ChevronRight className="w-8 h-8 ml-4" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default KnowledgeHub;