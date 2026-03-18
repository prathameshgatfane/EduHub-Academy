import React from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { teamMembers } from "@/data/courses"; // Ensure this points to your .js data file
import { Target, Eye, Trophy, Users, BookOpen, Award } from "lucide-react";

const achievements = [
  { icon: Users, value: "10,000+", label: "Students Trained" },
  { icon: Trophy, value: "95%", label: "Placement Rate" },
  { icon: BookOpen, value: "50+", label: "Courses Offered" },
  { icon: Award, value: "15+", label: "Industry Awards" },
];

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-extrabold text-4xl md:text-5xl text-primary-foreground mb-4"
          >
            About EduHub Academy
          </motion.h1>
          <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto">
            Empowering futures through quality education since 2015.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8">
          {[
            { 
              icon: Target, 
              title: "Our Mission", 
              text: "To provide accessible, high-quality education that bridges the gap between academic learning and industry requirements. We aim to nurture talent and create future leaders in technology and science." 
            },
            { 
              icon: Eye, 
              title: "Our Vision", 
              text: "To become India's most trusted educational institution, known for innovative teaching methods, outstanding placement records, and producing graduates who make a difference in the world." 
            },
          ].map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ delay: i * 0.1 }}
            >
              <Card className="p-8 border-0 shadow-md rounded-lg h-full">
                <item.icon className="w-12 h-12 text-edu-pink mb-4" />
                <h2 className="font-heading font-bold text-2xl text-foreground mb-3">{item.title}</h2>
                <p className="text-muted-foreground leading-relaxed">{item.text}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl text-center text-foreground mb-10">Our Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((a, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <a.icon className="w-10 h-10 text-primary mx-auto mb-2" />
                <div className="font-heading font-bold text-3xl text-edu-pink">{a.value}</div>
                <p className="text-muted-foreground text-sm mt-1">{a.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="font-heading font-bold text-3xl text-center text-foreground mb-10">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((m, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.1 }}
              >
                <Card className="text-center p-6 border-0 shadow-md rounded-lg h-full">
                  <div className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-heading font-bold text-2xl mx-auto mb-4">
                    {m.avatar}
                  </div>
                  <h3 className="font-heading font-semibold text-foreground">{m.name}</h3>
                  <p className="text-sm text-edu-pink font-medium mb-2">{m.role}</p>
                  <p className="text-sm text-muted-foreground">{m.bio}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;