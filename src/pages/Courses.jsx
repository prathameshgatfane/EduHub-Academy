import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { courses, courseCategories } from "@/data/courses"; // Points to your .js file
import { Star } from "lucide-react";
import { Link } from "react-router-dom";

const Courses = () => {
  const [filter, setFilter] = useState("All");

  // Filtering logic
  const filtered = filter === "All" 
    ? courses 
    : courses.filter((c) => c.category === filter);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-edu-blue pt-40 pb-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-black text-5xl md:text-7xl mb-6 tracking-tighter"
          >
            Professional <span className="text-edu-pink">Courses</span>
          </motion.h1>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto font-light">
            Master the skills that matter. Industry-led training designed to propel your career forward.
          </p>
        </div>
      </section>

      {/* Filter and Course Grid */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-16">
            {["All", ...courseCategories].map((cat) => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-2xl font-bold text-sm transition-all shadow-sm ${
                  filter === cat 
                    ? "bg-edu-blue text-white shadow-blue-200 scale-105" 
                    : "bg-white text-slate-500 hover:bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filtered.map((course, i) => (
              <motion.div 
                key={course.id} 
                initial={{ opacity: 0, scale: 0.95 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.05 }}
              >
                <Card className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg rounded-[2rem] overflow-hidden h-full flex flex-col bg-white dark:bg-slate-900">
                  {/* Image/Emoji Area */}
                  <div className="bg-slate-100 dark:bg-slate-800 h-48 flex items-center justify-center text-7xl group-hover:scale-110 transition-transform duration-700">
                    {course.image}
                  </div>
                  
                  <CardContent className="p-8 flex-1 flex flex-col">
                    <span className="text-[10px] font-black uppercase tracking-widest text-white bg-edu-blue px-3 py-1 rounded-full mb-4 inline-block w-fit">
                      {course.category}
                    </span>
                    <h3 className="font-heading font-bold text-2xl text-slate-900 dark:text-white mb-3 leading-tight group-hover:text-edu-blue transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-slate-500 mb-6 flex-1 text-base leading-relaxed">
                      {course.description}
                    </p>
                    
                    {/* Rating and Students */}
                    <div className="flex items-center justify-between mb-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span>{course.rating}</span>
                      </div>
                      <span className="text-sm font-bold text-slate-400">
                        {course.students} Students
                      </span>
                    </div>
                    
                    {/* Price and Action */}
                    <div className="flex items-center justify-between">
                      <span className="font-black text-2xl text-edu-red-brown">
                        {course.price}
                      </span>
                      <Link to="/contact">
                        <Button 
                          className="bg-edu-pink hover:bg-pink-700 text-white rounded-xl px-6 font-bold shadow-lg shadow-pink-100 transition-all hover:scale-105"
                        >
                          Enroll
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No courses found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Courses;