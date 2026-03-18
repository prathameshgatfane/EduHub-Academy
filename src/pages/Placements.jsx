import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { placements, companies } from "@/data/courses"; // Points to your .js data file
import { TrendingUp, Users, Building2, Award } from "lucide-react";

const placementStats = [
  { icon: TrendingUp, value: "95%", label: "Placement Rate" },
  { icon: Users, value: "5,000+", label: "Students Placed" },
  { icon: Building2, value: "200+", label: "Hiring Partners" },
  { icon: Award, value: "₹18 LPA", label: "Highest Package" },
];

const Placements = () => {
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
            Recent Placements
          </motion.h1>
          <p className="text-primary-foreground/80 text-lg">
            Our students are working at top companies worldwide.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-12 bg-card border-b">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6">
          {placementStats.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <s.icon className="w-10 h-10 text-primary mx-auto mb-2" />
              <div className="font-heading font-bold text-3xl text-edu-pink">{s.value}</div>
              <p className="text-muted-foreground text-sm font-medium">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Student Success Cards */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl text-center text-foreground mb-10">
            Success Stories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {placements.map((p, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-6 border-0 shadow-md rounded-lg text-center h-full hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 rounded-full bg-edu-pink text-primary-foreground flex items-center justify-center font-bold text-xl mx-auto mb-3">
                    {p.avatar}
                  </div>
                  <h3 className="font-heading font-semibold text-foreground">{p.name}</h3>
                  <p className="text-sm text-primary font-medium">{p.role}</p>
                  <p className="text-muted-foreground text-sm mt-1">{p.company}</p>
                  <div className="mt-4 inline-block bg-edu-red/10 text-edu-red font-bold text-sm px-4 py-1 rounded-full">
                    {p.package}
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Partners Grid */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-2xl text-center text-foreground mb-10">
            Our Hiring Partners
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {companies.map((c, i) => (
              <div 
                key={i} 
                className="bg-muted rounded-lg p-4 flex items-center justify-center h-20 hover:bg-muted/80 transition-colors border border-transparent hover:border-primary/10"
              >
                <span className="font-heading font-bold text-sm text-muted-foreground text-center">
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Placements;