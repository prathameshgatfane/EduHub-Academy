import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";
import { featuredCourses, testimonials, companies } from "@/data/courses";
import { 
  Users, Award, Building2, BookOpen, Star, 
  ChevronLeft, ChevronRight, CheckCircle2, 
  Lightbulb, Target, Clock, PlayCircle 
} from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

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

const heroSlides = [
  {
    title: "Join the Best Learning Institute",
    subtitle: "Empowering students with quality education since 2015.",
    cta: "Explore Courses",
    link: "/courses",
    bg: "bg-edu-blue"
  },
  {
    title: "100% Placement Assistance",
    subtitle: "Get placed in top companies with our expert guidance.",
    cta: "View Placements",
    link: "/placements",
    bg: "bg-edu-pink"
  },
  {
    title: "Unlock Your Potential Today",
    subtitle: "Learn cutting-edge skills from industry experts.",
    cta: "Book Free Demo",
    link: "/contact",
    bg: "bg-edu-red-brown"
  }
];

const demoVideos = [
  { id: 1, title: "Web Development Demo", duration: "10:25", thumbnail: "🌐" },
  { id: 2, title: "ReactJS Advanced Demo", duration: "12:40", thumbnail: "⚛️" },
  { id: 3, title: "Python for Beginners", duration: "08:15", thumbnail: "🐍" },
];

/**
 * Animated Counter Component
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
        const increment = Math.max(1, target / steps);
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
    <div ref={ref} className="font-heading font-bold text-4xl md:text-5xl text-edu-blue">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Carousel Section */}
      <section className="relative">
        <Carousel className="w-full" opts={{ loop: true }}>
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index} className="pl-0">
                <div className={`h-[500px] md:h-[650px] ${slide.bg} flex items-center justify-center text-center text-white px-4 relative overflow-hidden`}>
                   {/* Background Decorative Circles */}
                   <div className="absolute top-[-10%] left-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse"></div>
                   <div className="absolute bottom-[-10%] right-[-5%] w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
                   
                   <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl relative z-10"
                   >
                    <span className="inline-block bg-white/20 px-4 py-1.5 rounded-full text-sm font-semibold mb-6 backdrop-blur-md">
                      🏆 #1 Rated Learning Institute
                    </span>
                    <h1 className="font-heading font-extrabold text-5xl md:text-7xl mb-6 leading-tight">
                      {slide.title}
                    </h1>
                    <p className="text-xl md:text-2xl text-white/80 mb-10 font-light max-w-2xl mx-auto">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                      <Link to={slide.link}>
                        <Button className="bg-white text-gray-900 hover:bg-gray-100 rounded-full h-14 px-10 text-lg font-bold shadow-xl transition-all hover:scale-105">
                          {slide.cta}
                        </Button>
                      </Link>
                      <Link to="/contact">
                        <Button variant="outline" className="border-white/40 text-black hover:bg-white/10 rounded-full h-14 px-10 text-lg backdrop-blur-sm">
                          Book Free Demo
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
            <CarouselPrevious className="relative left-0 pointer-events-auto bg-white/10 border-0 hover:bg-white/20 text-white h-12 w-12" />
          </div>
          <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
            <CarouselNext className="relative right-0 pointer-events-auto bg-white/10 border-0 hover:bg-white/20 text-white h-12 w-12" />
          </div>
        </Carousel>
      </section>

      {/* Marquee Companies Section */}
      <section className="py-10 bg-white dark:bg-slate-900 border-b">
        <div className="container mx-auto px-4">
          <p className="text-center text-gray-500 uppercase tracking-widest text-sm font-bold mb-8">Trusted by Top Tech giants</p>
          <div className="relative overflow-hidden group">
            <div className="flex animate-scroll-left whitespace-nowrap">
              {[...companies, ...companies].map((c, i) => (
                <div key={i} className="inline-flex items-center justify-center mx-8 md:mx-16 px-6 py-4 rounded-xl bg-gray-50 dark:bg-slate-800 transition-all hover:shadow-md">
                   <span className="text-2xl md:text-3xl font-heading font-black bg-clip-text text-transparent bg-gradient-to-r from-gray-400 to-gray-600 opacity-60 hover:opacity-100 transition-opacity">
                    {c}
                   </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true }} 
                className="text-center group"
              >
                <div className="w-16 h-16 bg-edu-blue/10 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-edu-blue transition-colors duration-500">
                  <s.icon className="w-8 h-8 text-edu-blue group-hover:text-white transition-colors duration-500" />
                </div>
                <AnimatedCounter target={s.value} suffix={s.suffix} />
                <p className="text-slate-500 mt-2 font-medium text-lg">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Demo Classes (Videos) Section */}
      <section className="py-24 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-edu-pink font-bold uppercase tracking-wider mb-4 block">Learn Before You Join</span>
              <h2 className="font-heading font-bold text-4xl md:text-5xl text-slate-900 dark:text-white">Free Demo Classes</h2>
              <p className="text-slate-500 text-lg mt-4">Watch our expert faculty in action. Experience the quality of teaching that makes us the best in the industry.</p>
            </div>
            <Link to="/courses">
              <Button variant="link" className="text-edu-blue font-bold text-lg p-0 hover:no-underline flex items-center gap-2">
                Explore More Classes <ChevronRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {demoVideos.map((video, i) => (
              <motion.div 
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="video-container mb-6 relative group">
                  <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center group-hover:bg-slate-900/60 transition-all duration-300">
                    <PlayCircle className="w-20 h-20 text-white/80 group-hover:text-white group-hover:scale-110 transition-all duration-300 drop-shadow-2xl" />
                  </div>
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-bold">
                    PREVIEW
                  </div>
                  <div className="absolute bottom-4 right-4 bg-edu-blue px-3 py-1 rounded text-white text-xs font-bold">
                    {video.duration}
                  </div>
                  <div className="w-full h-full bg-slate-100 flex items-center justify-center text-8xl">
                    {video.thumbnail}
                  </div>
                </div>
                <h3 className="font-heading font-bold text-xl mb-2 group-hover:text-edu-blue transition-colors">
                  {video.title}
                </h3>
                <p className="text-slate-500">Industry Expert | Certified Academy Session</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-edu-red-brown text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-[-20deg] translate-x-1/2"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">Why EduHub Academy?</h2>
            <div className="h-1.5 w-24 bg-edu-pink mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChoose.map((item, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }} 
                whileInView={{ opacity: 1, y: 0 }}
                className="bg-white/10 backdrop-blur-md p-8 rounded-2xl hover:bg-white/20 transition-all border border-white/10 group h-full"
              >
                <item.icon className="w-12 h-12 text-edu-pink mb-6 group-hover:scale-110 transition-transform" />
                <h3 className="font-heading font-bold text-xl mb-4">{item.title}</h3>
                <p className="text-white/70 leading-relaxed text-lg">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses Carousel */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl text-slate-900 dark:text-white mb-4">Top Featured Courses</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">Our most popular industry-standard courses designed for your career growth.</p>
          </div>
          
          <Carousel className="w-full max-w-6xl mx-auto" opts={{ align: "start" }}>
            <CarouselContent>
              {featuredCourses.map((course) => (
                <CarouselItem key={course.id} className="md:basis-1/2 lg:basis-1/3 p-4">
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
                    <Card className="group hover:shadow-2xl transition-all duration-500 border-0 shadow-lg rounded-2xl overflow-hidden h-full flex flex-col">
                      <div className="bg-slate-200 h-48 flex items-center justify-center text-7xl group-hover:scale-105 transition-transform duration-700">
                        {course.image}
                      </div>
                      <CardContent className="p-8 flex-1 flex flex-col">
                        <span className="text-xs font-black uppercase tracking-widest text-white bg-edu-blue px-3 py-1 rounded-full mb-4 inline-block w-fit">
                          {course.category}
                        </span>
                        <h3 className="font-heading font-bold text-2xl text-slate-900 dark:text-white mb-3 leading-tight group-hover:text-edu-blue transition-colors">
                          {course.title}
                        </h3>
                        <p className="text-slate-500 mb-6 flex-1 text-lg">
                          {course.description}
                        </p>
                        <div className="flex items-center gap-2 mb-6">
                          <div className="flex text-yellow-500">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < Math.floor(course.rating) ? "fill-current" : "opacity-30"}`} />
                            ))}
                          </div>
                          <span className="text-sm font-bold text-slate-400">({course.students})</span>
                        </div>
                        <div className="flex items-center justify-between pt-6 border-t font-heading">
                          <span className="font-black text-2xl text-edu-red-brown">{course.price}</span>
                          <Link to="/courses">
                            <Button className="bg-edu-pink hover:bg-edu-pink/90 text-white rounded-xl px-6 font-bold shadow-lg shadow-edu-pink/20">
                              Enroll Now
                            </Button>
                          </Link>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="hidden md:block">
              <CarouselPrevious className="h-12 w-12 border-2 border-edu-blue text-edu-blue hover:bg-edu-blue hover:text-white -left-16" />
              <CarouselNext className="h-12 w-12 border-2 border-edu-blue text-edu-blue hover:bg-edu-blue hover:text-white -right-16" />
            </div>
          </Carousel>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-edu-blue text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading font-bold text-4xl md:text-5xl mb-4">Success Stories</h2>
            <p className="text-blue-100 text-lg">Hear from our students who achieved their dreams.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div 
                key={t.id} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-white p-8 rounded-3xl shadow-xl relative"
              >
                <div className="absolute -top-6 left-8 w-12 h-12 bg-edu-pink rounded-2xl flex items-center justify-center font-bold text-xl shadow-lg">
                  {t.avatar}
                </div>
                <div className="pt-4">
                  <p className="text-slate-800 italic text-lg mb-6 leading-relaxed">"{t.text}"</p>
                  <div className="border-t pt-6">
                    <p className="font-heading font-bold text-slate-900">{t.name}</p>
                    <p className="text-edu-blue font-semibold text-sm">{t.course}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Contact CTA */}
      <section className="py-24 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto glass p-10 md:p-16 rounded-[40px] shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-edu-pink/5 rounded-full -mr-32 -mt-32"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-edu-blue font-black uppercase tracking-tighter text-6xl opacity-5 block mb-4">CONTACT</span>
                <h2 className="font-heading font-black text-4xl md:text-6xl text-slate-900 dark:text-white mb-8">Ready to Start?</h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
                      <span className="text-2xl">📍</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-700">Visit Us</h4>
                      <p className="text-slate-500">123, Education Lane, Knowledge City, Maharashtra 411001</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-6">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center shrink-0">
                      <span className="text-2xl">📞</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-slate-700">Call Us</h4>
                      <p className="text-slate-500 font-bold">+91 98765 43210</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-900 p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100 dark:border-slate-800">
                <ContactForm title="Book a Free Session" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
