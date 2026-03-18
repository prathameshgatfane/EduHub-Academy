import React, { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { knowledgeHubResources } from "@/data/courses";
import { Download, FileText } from "lucide-react";

// Generate categories dynamically from the data
const categories = ["All", ...Array.from(new Set(knowledgeHubResources.map(r => r.category)))];

const KnowledgeHub = () => {
  const [filter, setFilter] = useState("All");

  // Filtering logic
  const filtered = filter === "All" 
    ? knowledgeHubResources 
    : knowledgeHubResources.filter(r => r.category === filter);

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
            Knowledge Hub
          </motion.h1>
          <p className="text-primary-foreground/80 text-lg">
            Free study materials and resources for all students.
          </p>
        </div>
      </section>

      {/* Resource Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          
          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map(cat => (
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

          {/* Resources Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((r, i) => (
              <motion.div 
                key={r.id} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.03 }}
              >
                <Card className="p-6 border-0 shadow-md rounded-lg hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-2xl shrink-0">
                      {r.emoji}
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-foreground">{r.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {r.category} · {r.size}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4 mt-auto">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{r.type} Document</span>
                  </div>

                  <Button 
                    className="w-full bg-edu-pink hover:bg-edu-pink/90 text-primary-foreground rounded" 
                    size="sm"
                    onClick={() => alert(`Starting download for: ${r.title}`)}
                  >
                    <Download className="w-4 h-4 mr-2" /> Download Free
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {filtered.length === 0 && (
            <div className="text-center py-20 text-muted-foreground">
              No resources found for this category.
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default KnowledgeHub;