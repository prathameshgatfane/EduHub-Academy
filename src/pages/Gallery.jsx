import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { galleryImages } from "@/data/courses"; // Ensure this points to your .js file
import { X } from "lucide-react";

// Generate unique categories for filtering
const categories = ["All", ...Array.from(new Set(galleryImages.map((g) => g.category)))];

const Gallery = () => {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = filter === "All" 
    ? galleryImages 
    : galleryImages.filter((g) => g.category === filter);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-extrabold text-4xl md:text-5xl text-primary-foreground mb-4"
          >
            Gallery
          </motion.h1>
          <p className="text-primary-foreground/80 text-lg">
            Glimpses of life at EduHub Academy.
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button 
                key={cat} 
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded font-medium text-sm transition-colors ${
                  filter === cat 
                    ? "bg-edu-pink text-primary-foreground" 
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <AnimatePresence mode="popLayout">
              {filtered.map((img) => (
                <motion.div 
                  key={img.id} 
                  layout 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="cursor-pointer group" 
                  onClick={() => setSelected(img.id)}
                >
                  <div className="bg-muted rounded-lg aspect-square flex flex-col items-center justify-center gap-2 group-hover:shadow-lg group-hover:shadow-edu-pink/10 transition-all border border-transparent hover:border-edu-pink/20">
                    <span className="text-5xl group-hover:scale-110 transition-transform">
                      {img.emoji}
                    </span>
                    <p className="font-heading font-semibold text-sm text-foreground text-center px-2">
                      {img.title}
                    </p>
                    <span className="text-xs text-muted-foreground">{img.category}</span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-foreground/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div 
              initial={{ scale: 0.8, y: 20 }} 
              animate={{ scale: 1, y: 0 }} 
              exit={{ scale: 0.8, y: 20 }}
              className="bg-card rounded-xl p-8 max-w-md w-full text-center shadow-2xl relative" 
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelected(null)} 
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              {(() => {
                const img = galleryImages.find((g) => g.id === selected);
                return img ? (
                  <>
                    <span className="text-8xl block mb-6 animate-bounce-short">
                      {img.emoji}
                    </span>
                    <h3 className="font-heading font-bold text-2xl text-foreground mb-2">
                      {img.title}
                    </h3>
                    <p className="text-edu-pink font-medium text-sm bg-edu-pink/10 inline-block px-3 py-1 rounded-full">
                      {img.category}
                    </p>
                  </>
                ) : null;
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;