import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryImages } from "@/data/courses";
import { X, Maximize2, Camera, Calendar, MapPin, Briefcase, Zap, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

const categoryMeta = {
  "Events": { icon: Calendar, color: "bg-edu-pink" },
  "Workshop": { icon: Zap, color: "bg-edu-blue" },
  "Campus": { icon: MapPin, color: "bg-edu-red-brown" },
  "Placements": { icon: Briefcase, color: "bg-edu-blue" },
};

const categoryImages = {
  "Events": "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
  "Workshop": "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
  "Campus": "https://images.unsplash.com/photo-1523050853064-802164537a12?q=80&w=2070&auto=format&fit=crop",
  "Placements": "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1974&auto=format&fit=crop",
};

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ["All", ...Array.from(new Set(galleryImages.map((g) => g.category)))];

  const filtered = useMemo(() => {
     return activeFilter === "All" 
      ? galleryImages 
      : galleryImages.filter((g) => g.category === activeFilter);
  }, [activeFilter]);

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-slate-900 pt-44 pb-24 text-white relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-edu-blue opacity-10 mix-blend-multiply"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-edu-pink opacity-10 rounded-full -mr-32 -mt-32 blur-[120px]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.span 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-block bg-white/10 px-6 py-2 rounded-full text-sm font-black text-edu-pink mb-8 backdrop-blur-md border border-white/10 uppercase tracking-[0.3em]"
          >
            Visual Journey
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-black text-5xl md:text-8xl mb-8 tracking-tighter leading-tight"
          >
            Our <span className="text-edu-pink">Gallery</span>
          </motion.h1>
          <p className="text-slate-400 text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
            Capturing the moments of growth, innovation, and celebration at EduHub Academy.
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          
          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-20">
            {categories.map((cat) => {
              const meta = categoryMeta[cat] || { icon: Camera, color: "bg-slate-900" };
              return (
                <button 
                  key={cat} 
                  onClick={() => setActiveFilter(cat)}
                  className={`flex items-center gap-3 px-8 py-4 rounded-2xl font-black text-sm transition-all shadow-sm group ${
                    activeFilter === cat 
                      ? "bg-edu-blue text-white shadow-xl shadow-blue-200 -translate-y-1" 
                      : "bg-slate-50 text-slate-500 hover:bg-slate-100 border border-slate-100"
                  }`}
                >
                  <meta.icon className={`w-5 h-5 ${activeFilter === cat ? "text-white" : "text-edu-blue"}`} />
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Image Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-8 space-y-8">
            <AnimatePresence mode="popLayout">
              {filtered.map((img) => (
                <motion.div 
                  key={img.id} 
                  layout 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="relative group cursor-pointer break-inside-avoid rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 border border-slate-100"
                  onClick={() => setSelectedImage(img)}
                >
                  <img 
                    src={categoryImages[img.category] || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop"} 
                    alt={img.title}
                    className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                    <div className="flex items-center justify-between gap-4">
                       <div>
                          <p className="text-white font-black text-xl mb-1">{img.title}</p>
                          <span className="text-edu-pink font-black text-[10px] uppercase tracking-[0.2em]">{img.category}</span>
                       </div>
                       <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center text-white border border-white/20">
                          <Maximize2 className="w-6 h-6" />
                       </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-900/95 backdrop-blur-xl flex items-center justify-center p-6 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.8, y: 50 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.8, y: 50 }}
              className="bg-white rounded-[4rem] overflow-hidden max-w-6xl w-full shadow-2xl relative" 
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedImage(null)} 
                className="absolute top-8 right-8 z-[110] w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center hover:bg-edu-pink transition-colors shadow-xl"
              >
                <X className="w-8 h-8" />
              </button>
              
              <div className="grid grid-cols-1 lg:grid-cols-2">
                 <div className="h-[400px] lg:h-[700px] relative overflow-hidden">
                    <img 
                      src={categoryImages[selectedImage.category]} 
                      alt={selectedImage.title}
                      className="w-full h-full object-cover"
                    />
                 </div>
                 <div className="p-12 md:p-20 flex flex-col justify-center">
                    <span className="text-edu-blue font-black uppercase tracking-[0.4em] mb-6 block text-sm">Gallery Entry</span>
                    <h2 className="font-heading font-black text-4xl md:text-6xl text-slate-900 mb-8 tracking-tighter leading-tight">
                      {selectedImage.title}
                    </h2>
                    <div className="flex items-center gap-6 mb-12">
                       <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                          <MapPin className="w-5 h-5 text-edu-pink" />
                          <span className="font-bold text-slate-500">{selectedImage.category}</span>
                       </div>
                       <div className="flex items-center gap-3 px-6 py-3 bg-slate-50 rounded-2xl border border-slate-100">
                          <Calendar className="w-5 h-5 text-edu-blue" />
                          <span className="font-bold text-slate-500">Captured in 2024</span>
                       </div>
                    </div>
                    <p className="text-slate-500 text-xl leading-relaxed font-medium mb-12">
                       Experience the vibrant life at our campus. This moment represents the dedication and passion our students bring to their learning environment every single day.
                    </p>
                    <Button 
                      className="h-16 px-12 rounded-2xl bg-edu-blue hover:bg-edu-pink text-white font-black text-xl shadow-xl transition-all w-fit"
                      onClick={() => setSelectedImage(null)}
                    >
                       Close Preview
                    </Button>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;