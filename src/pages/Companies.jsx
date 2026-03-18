import React from "react";
import { motion } from "framer-motion";
import { companies } from "@/data/courses"; // Ensure this points to your converted .js data file

const Companies = () => {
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
            Our Partner Companies
          </motion.h1>
          <p className="text-primary-foreground/80 text-lg">
            Trusted by 200+ leading companies across India.
          </p>
        </div>
      </section>

      {/* Static Grid */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {companies.map((c, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.03 }}
                className="bg-muted rounded-lg p-8 flex items-center justify-center hover:shadow-lg transition-shadow"
              >
                <span className="font-heading font-bold text-lg text-muted-foreground">{c}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Scrolling Carousel */}
      <section className="py-12 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-2xl text-center text-foreground mb-8">
            Companies Hiring Our Students
          </h2>
          <div className="overflow-hidden">
            <div className="flex animate-scroll-left" style={{ width: "200%" }}>
              {[...companies, ...companies].map((c, i) => (
                <div 
                  key={i} 
                  className="flex-shrink-0 w-40 h-24 mx-4 bg-card rounded-lg shadow-sm flex items-center justify-center"
                >
                  <span className="font-heading font-bold text-muted-foreground">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Companies;