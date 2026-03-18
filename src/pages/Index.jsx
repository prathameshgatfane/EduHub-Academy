import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";
import { featuredCourses, testimonials, companies } from "@/data/courses";
import { 
  Users, Award, Building2, BookOpen, Star, 
  ChevronLeft, ChevronRight, CheckCircle2, 
  Lightbulb, Target, Clock 
} from "lucide-react";

const stats = [
  { icon: Users, value: 10000, suffix: "+", label: "Students Trained" },
  { icon: Award, value: 5000, suffix: "+", label: "Students Placed" },
  { icon: Building2, value: 200, suffix: "+", label: "Partner Companies" },
  { icon: BookOpen, value: 50, suffix: "+", label: "Expert Courses" },
];

const whyChoose = [
  { icon: CheckCircle2, title: "Expert Faculty", desc: "Learn from industry professionals with 10+ years of experience." },
  { icon: Target, title: "100% Placement Assistance", desc: "Dedicated placement cell with strong corporate connections." },
  { icon: Lightbulb, title: "Hands-on Learning", desc: "Practical projects and real-world case studies in every course." },
  { icon: Clock, title: "Flexible Timings", desc: "Morning, evening and weekend batches to suit your schedule." },
];

/**
 * Animated Counter Component for the Stats section
 */
function AnimatedCounter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 2000;
        const steps = 60;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="font-heading font-bold text-4xl md:text-5xl text-edu-pink">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

const Index = () => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const isBrowser = typeof window !== "undefined";
  const visibleCount = isBrowser && window.innerWidth < 768 ? 1 : 3;

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <section className="bg-primary py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block bg-edu-pink/20 text-edu-pink font-semibold text-sm px-4 py-1.5 rounded mb-4">
                🏆 #1 Rated Learning Institute
              </span>
              <h1 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl text-primary-foreground leading-tight mb-6">
                Join the Best<br />Learning Institute
              </h1>
              <p className="text-primary-foreground/80 text-lg mb-8 max-w-lg">
                Empowering students with quality education, industry-ready skills, and guaranteed placement assistance since 2015.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/courses">
                  <Button className="bg-edu-pink hover:bg-edu-pink/90 text-primary-foreground rounded h-12 px-8 text-base font-semibold">
                    Enroll Now →
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 rounded h-12 px-8 text-base">
                    Book Free Demo
                  </Button>
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 40 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hidden lg:flex justify-center"
            >
              <div className="bg-primary-foreground/10 rounded-lg p-12 text-center">
                <div className="text-8xl mb-4">🎓</div>
                <p className="text-primary-foreground font-heading font-bold text-xl">10,000+ Students Trust Us</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <s.icon className="w-10 h-10 text-primary mx-auto mb-3" />
                <AnimatedCounter target={s.value} suffix={s.suffix} />
                <p className="text-muted-foreground mt-1 font-medium">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-3">Featured Courses</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Choose from our wide range of industry-relevant courses designed by experts.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCourses.map((course, i) => (
              <motion.div key={course.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <Card className="group hover:shadow-xl hover:shadow-edu-pink/10 transition-all duration-300 border-0 shadow-md rounded-lg overflow-hidden h-full">
                  <div className="bg-muted h-40 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">{course.image}</div>
                  <CardContent className="p-5">
                    <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">{course.category}</span>
                    <h3 className="font-heading font-semibold text-foreground mt-2 mb-1 line-clamp-1">{course.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">{course.description}</p>
                    <div className="flex items-center gap-1 mb-3">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} className={`w-3.5 h-3.5 ${j < Math.floor(course.rating) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`} />
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-edu-red text-lg">{course.price}</span>
                      <Link to="/courses">
                        <Button size="sm" className="bg-edu-pink hover:bg-edu-pink/90 text-primary-foreground rounded text-xs">Enroll</Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12">Why Choose EduHub Academy?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="p-6 border-0 shadow-sm bg-muted/30 rounded-lg h-full">
                  <item.icon className="w-12 h-12 text-edu-pink mx-auto mb-4" />
                  <h3 className="font-heading font-semibold text-foreground mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-muted/50 border-t">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Start Your Career Journey</h2>
              <p className="text-muted-foreground mb-6 text-lg">Don't wait for the right opportunity, create it. Join thousands of successful students who have built their careers with us.</p>
              <div className="flex flex-col space-y-3 text-muted-foreground">
                <p className="flex items-center gap-2">✅ Industry recognized certification</p>
                <p className="flex items-center gap-2">✅ Resume building and mock interviews</p>
                <p className="flex items-center gap-2">✅ Lifetime access to alumni network</p>
              </div>
            </div>
            <ContactForm title="Request Callback" subtitle="Leave your number and we'll call you back." />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;