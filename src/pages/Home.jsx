import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import ContactForm from "@/components/ContactForm";
import UserSelection from "@/components/UserSelection";
import { useUser } from "@/context/UserContext";
import { featuredCourses, testimonials, companies, courses } from "@/data/courses";
import { 
  Users, Award, Building2, BookOpen, Star, 
  ChevronLeft, ChevronRight, CheckCircle2, 
  Lightbulb, Target, Clock, PlayCircle, 
  Search, Rocket, Monitor, Cog, HardHat, Zap, Heart, ShieldCheck,
  Calculator, FlaskConical, PenTool, TestTube2, Dna, BarChart3, Briefcase, GraduationCap, Laptop, Globe, Atom, Code2, FileJson, Mail, MapPin, Phone
} from "lucide-react";

const courseIcons = {
  Calculator, FlaskConical, PenTool, BookOpen, Zap, TestTube2, Dna, BarChart3,
  GraduationCap, Briefcase, Laptop, Globe, Atom, Code2, FileJson
};
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";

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
    title: "Shape Your Future with EduHub",
    subtitle: "Empowering students with quality education since 2025.",
    cta: "Explore Courses",
    link: "/courses",
    bg: "https://media.gettyimages.com/id/2197390338/photo/mature-professor-talking-on-a-class-at-lecture-hall.jpg?s=612x612&w=0&k=20&c=uw1q0AWclEXhoKTNwpGE2RCMhcQcKruwmQAAve5smM4=",
    color: "bg-edu-blue"
  },
  {
    title: "100% Placement Assistance",
    subtitle: "Get placed in top companies with our expert guidance.",
    cta: "View Placements",
    link: "/placements",
    bg: "https://media.gettyimages.com/id/2122148349/photo/writing-an-exam-at-the-university.jpg?s=612x612&w=0&k=20&c=LgVzLcd_cxNDQrolZFFqg7AIQnTd_xBrvdWfr-eVoK8=",
    color: "bg-edu-pink"
  },
  {
    title: "Master Modern Technologies",
    subtitle: "Learn cutting-edge skills from industry experts.",
    cta: "Book Free Demo",
    link: "/contact",
    bg: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop",
    color: "bg-edu-red-brown"
  }
];

const demoCategories = [
  { id: "5th-10th", title: "5th–10th", icon: BookOpen, desc: "Foundations for school success." },
  { id: "11th-12th", title: "11th–12th", icon: Award, desc: "Board exam excellence." },
  { id: "JEE", title: "JEE", icon: Rocket, desc: "Engineering entrance prep." },
  { id: "NEET", title: "NEET", icon: Heart, desc: "Medical entrance prep." },
  { id: "CET", title: "CET", icon: Target, desc: "State level entrance prep." },
  { id: "Engineering", title: "Engineering", icon: GraduationCap, desc: "Technical mastery." },
];

const demoVideos = [
  { id: "jee", title: "JEE Advanced Strategy", youtubeId: "ScMzIvxBSi4", thumbnail: "https://images.unsplash.com/photo-1629853920708-8e6c464c502b?q=80&w=2070&auto=format&fit=crop" },
  { id: "neet", title: "NEET Biology Masterclass", youtubeId: "c_sB4aF0xZg", thumbnail: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop" },
  { id: "programming", title: "React Web Dev Course", youtubeId: "bMknfKXIFA8", thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2070&auto=format&fit=crop" }
];

const courseImages = {
  "5th-10th Standard": "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop",
  "11th & 12th": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop",
  "Graduation": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop",
  "Tech Courses": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop"
};

const categoriesList = [
  { id: "5th-10th", title: "5th-10th", image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop", desc: "Foundations for school success." },
  { id: "11th-12th", title: "11th-12th (PCM/PCB)", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=2070&auto=format&fit=crop", desc: "Board exam excellence." },
  { id: "JEE", title: "JEE", image: "https://images.unsplash.com/photo-1629853920708-8e6c464c502b?q=80&w=2070&auto=format&fit=crop", desc: "Engineering entrance prep." },
  { id: "NEET", title: "NEET", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop", desc: "Medical entrance prep." },
  { id: "CET", title: "CET", image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2070&auto=format&fit=crop", desc: "State level entrance prep." },
  { id: "Engineering", title: "Engineering", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=2072&auto=format&fit=crop", desc: "Technical mastery." }
];

function VideoCard({ video }) {
  const [isPlaying, setIsPlaying] = useState(false);
  return (
    <div className="relative group rounded-[2.5rem] overflow-hidden bg-slate-900 border-4 border-white/10 aspect-video shadow-2xl flex flex-col">
      {!isPlaying ? (
        <>
          <img src={video.thumbnail} alt={video.title} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10 bg-black/10">
            <button 
              onClick={() => setIsPlaying(true)}
              className="w-16 h-16 bg-edu-blue rounded-full flex items-center justify-center text-white shadow-xl shadow-blue-500/30 hover:scale-110 transition-transform mb-6 border-2 border-white/20 hover:bg-edu-pink hover:border-edu-pink"
            >
              <PlayCircle className="w-8 h-8 fill-current text-white translate-x-0.5" />
            </button>
            <h3 className="text-2xl font-black text-white drop-shadow-lg">{video.title}</h3>
          </div>
        </>
      ) : (
        <iframe 
          width="100%" 
          height="100%" 
          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`} 
          title="YouTube video player" 
          frameBorder="0" 
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
          allowFullScreen
          className="w-full h-full absolute inset-0"
        ></iframe>
      )}
    </div>
  );
}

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
  const { userType, levelTwo, levelThree, searchQuery } = useUser();

  // Simple filtering logic for demo purposes
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (searchQuery) return matchesSearch;

    if (!userType) return true; // Show all if no user type

    if (userType === "School Student") return course.category === "5th-10th Standard";
    if (userType === "11th-12th Student") return course.category === "11th & 12th";
    if (userType === "Engineering Student") return course.category === "Graduation" || course.category === "Tech Courses";
    if (userType === "Parent") return true; // Parents see everything / trust indicators

    return true;
  });

  const companiesLogos = [
  // TECH GIANTS
  { src: "https://cdn.simpleicons.org/google/4285f4/80", name: "Google" },
  { src: "https://cdn.simpleicons.org/microsoft/00bcf2/80", name: "Microsoft" },
  { src: "https://cdn.simpleicons.org/amazonaws/ff9900/80", name: "AWS" },
  { src: "https://cdn.simpleicons.org/netflix/e50914/80", name: "Netflix" },
  
  // ENTERPRISE
  { src: "https://cdn.simpleicons.org/facebook/1877f2/80", name: "Meta" },
  { src: "https://cdn.simpleicons.org/ibm/006699/80", name: "IBM" },
  { src: "https://cdn.simpleicons.org/salesforce/00a1e0/80", name: "Salesforce" },
  { src: "https://cdn.simpleicons.org/intel/0071c5/80", name: "Intel" },
  
  // DEV TOOLS
  { src: "https://cdn.simpleicons.org/atlassian/0030a0/80", name: "Atlassian" },
  { src: "https://cdn.simpleicons.org/adobe/a42032/80", name: "Adobe" },
  { src: "https://cdn.simpleicons.org/oracle/f80000/80", name: "Oracle" },
  { src: "https://cdn.simpleicons.org/sap/0f52a5/80", name: "SAP" }
];


  return (
    <div className="overflow-hidden bg-white">
      <UserSelection />
      
      {/* Hero Carousel Section */}
      <section className="relative">
        <Carousel className="w-full" opts={{ loop: true }} plugins={[Autoplay({ delay: 4000 })]}>
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={index} className="pl-0">
                <div className="relative h-[600px] md:h-[750px] w-full flex items-center justify-center overflow-hidden">
                   {/* Background Image with Overlay */}
                   <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 scale-105 group-hover:scale-100"
                    style={{ backgroundImage: `url(${slide.bg})` }}
                   ></div>
                   <div className={`absolute inset-0 ${slide.color} opacity-80 mix-blend-multiply`}></div>
                   <div className="absolute inset-0 bg-slate-900/60"></div>
                   
                   <motion.div 
                    initial={{ opacity:0 , y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-4xl relative z-10 text-center text-white px-6"
                   >
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="inline-block bg-white/20 px-6 py-2 rounded-full text-sm font-black mb-8 backdrop-blur-md border border-white/20 uppercase tracking-[0.2em]"
                    >
                      Empowering Excellence
                    </motion.span>
                    <h1 className="font-heading font-black text-5xl md:text-8xl mb-8 leading-none tracking-tighter">
                      {slide.title}
                    </h1>
                    <p className="text-xl md:text-3xl text-white/80 mb-12 font-medium max-w-2xl mx-auto leading-relaxed">
                      {slide.subtitle}
                    </p>
                    <div className="flex flex-wrap justify-center gap-6">
                      <Link to={slide.link}>
                        <Button className="bg-white text-slate-900 hover:bg-edu-pink hover:text-white rounded-2xl h-16 px-12 text-xl font-black shadow-2xl transition-all hover:scale-105 active:scale-95">
                          {slide.cta}
                        </Button>
                      </Link>
                      <Link to="/contact">
                        <Button variant="outline" className="border-white/40 text-black md:text-black hover:bg-white/20 rounded-2xl h-16 px-12 text-xl font-bold backdrop-blur-sm transition-all border-2">
                          Book Free Demo
                        </Button>
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </section>

     {/* Marquee Companies Section */}
      <section className="py-12 bg-slate-50 border-y border-slate-100">
        <div className="container mx-auto px-4">
          <p className="text-center text-slate-400 uppercase tracking-[0.3em] text-xs font-black mb-10">
            Our Strategic Partners & Recruiters
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-left whitespace-nowrap gap-8 items-center">
              {[
                // Duplicate array for seamless loop
                ...companiesLogos, ...companiesLogos
              ].map((logo, i) => (
                <div key={i} className="inline-flex items-center justify-center px-8 py-6 group">
                  <img 
                    src={logo.src} 
                    alt={logo.name}
                    className="h-12 w-auto max-h-16 object-contain opacity-60 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* Stats Section with Personalization Context */}
      <section className="py-24 bg-pink-50">
        <div className="container mx-auto px-4">
          {userType && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-20 p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8"
            >
              <div className="flex items-center gap-6 text-center md:text-left">
                <div className="w-16 h-16 bg-edu-blue rounded-2xl flex items-center justify-center text-white shadow-xl">
                  <Star className="w-8 h-8 fill-current" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900">Recommended for you</h2>
                  <p className="text-slate-500 font-bold text-lg">Showing content for <span className="text-edu-pink">{levelThree || levelTwo || userType}</span></p>
                </div>
              </div>
              <Button onClick={() => window.location.reload()} variant="outline" className="rounded-xl border-slate-200 font-bold text-slate-600">Change Profile</Button>
            </motion.div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                viewport={{ once: true }} 
                className="text-center group p-10 rounded-[2.5rem] hover:bg-slate-50 transition-colors duration-500"
              >
                <div className="w-20 h-20 bg-edu-blue/10 rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:bg-edu-blue transition-colors duration-500 shadow-sm group-hover:shadow-xl group-hover:shadow-blue-200">
                  <s.icon className="w-10 h-10 text-edu-blue group-hover:text-white transition-colors duration-500" />
                </div>
                <AnimatedCounter target={s.value} suffix={s.suffix} />
                <p className="text-slate-400 mt-4 font-bold text-lg uppercase tracking-widest">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Demo Classes Section */}
      <section className="py-32 bg-edu-blue text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/4 h-full bg-edu-pink opacity-20 blur-[120px]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 text-center md:text-left">
            <div className="max-w-2xl">
              <span className="text-edu-pink font-black uppercase tracking-[0.3em] mb-6 block drop-shadow-sm">Unlock Your Potential</span>
              <h2 className="font-heading font-black text-5xl md:text-7xl leading-tight text-white drop-shadow-md">Free Demo Classes</h2>
              <p className="text-blue-100 text-xl mt-6 leading-relaxed font-medium">Watch our expert faculty in action. Experience the quality of teaching before you enroll.</p>
            </div>
            <Link to="/courses">
              <Button className="bg-white hover:bg-edu-pink text-edu-blue hover:text-white rounded-2xl h-16 px-10 text-xl font-black shadow-2xl flex items-center gap-4 transition-all">
                View All Sessions <ChevronRight className="w-6 h-6" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {demoVideos.map((video, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <VideoCard video={video} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured / Personalized Courses Section */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-20">
            <div>
              <h2 className="font-heading font-black text-4xl md:text-6xl text-slate-900 mb-4 tracking-tighter">
                {searchQuery ? "Search Results" : userType ? "Customized For You" : "Featured Courses"}
              </h2>
              <p className="text-slate-400 text-xl font-bold uppercase tracking-widest">{filteredCourses.length} Courses Available</p>
            </div>
            <div className="hidden md:flex gap-4">
              <Link to="/courses">
                <Button variant="ghost" className="font-black text-edu-blue text-lg hover:bg-blue-50">See All Courses</Button>
              </Link>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence>
              {filteredCourses.slice(0, 6).map((course) => (
                <motion.div 
                  key={course.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                >
                  <Card className="group hover:-translate-y-2 hover:shadow-2xl hover:shadow-edu-blue/10 transition-all duration-500 border border-slate-100 shadow-xl rounded-[2.5rem] overflow-hidden h-full flex flex-col bg-white">
                    <div className="h-56 relative overflow-hidden bg-slate-100">
                      <img 
                        src={courseImages[course.category] || courseImages["Tech Courses"]} 
                        alt={course.title} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors duration-500"></div>
                    </div>
                    <CardContent className="p-10 flex-1 flex flex-col relative bg-white">
                      <div className="flex items-center justify-between mb-6">
                        <span className="text-xs font-black uppercase tracking-widest text-white bg-edu-blue px-4 py-2 rounded-xl">
                          {course.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-yellow-500 bg-yellow-50 px-3 py-1.5 rounded-xl">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-black">{course.rating}</span>
                        </div>
                      </div>
                      <h3 className="font-heading font-black text-3xl text-slate-900 mb-4 leading-none tracking-tight group-hover:text-edu-blue transition-colors">
                        {course.title}
                      </h3>
                      <p className="text-slate-500 mb-8 flex-1 text-lg leading-relaxed">
                        {course.description}
                      </p>
                      <div className="flex items-center justify-between pt-8 border-t border-slate-50 font-heading">
                        <div className="flex flex-col">
                          <span className="text-slate-400 text-sm font-bold uppercase tracking-wider">Starts from</span>
                          <span className="font-black text-3xl text-slate-900">{course.price}</span>
                        </div>
                        <Link to="/contact">
                          <Button className="bg-edu-pink hover:bg-edu-pink/90 text-white rounded-2xl h-14 px-8 text-lg font-black shadow-xl shadow-pink-200 hover:-translate-y-1 transition-all">
                            Enroll Now
                          </Button>
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Parent Specific Trust Section / General Trust */}
      <section className="py-32 bg-edu-red-brown text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 -skew-x-12 translate-x-1/2"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-edu-pink font-black uppercase tracking-[0.4em] mb-6 block">Trust & Excellence</span>
              <h2 className="font-heading font-black text-5xl md:text-7xl mb-8 leading-tight">Why Parents Trust EduHub</h2>
              <div className="space-y-8">
                {[
                  { icon: ShieldCheck, title: "Safety & Guidance", desc: "A secure environment with professional mentorship for every student." },
                  { icon: Target, title: "Consistent Results", desc: "Top percentages in 10th & 12th boards year after year." },
                  { icon: Users, title: "Expert Community", desc: "Connect with thousands of successful alumni globally." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center shrink-0 group-hover:bg-edu-pink transition-colors">
                      <item.icon className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-black text-2xl mb-2">{item.title}</h4>
                      <p className="text-white/60 text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-10 bg-white/5 rounded-full blur-[100px]"></div>
              <div className="grid grid-cols-2 gap-6 relative z-10">
                <div className="bg-white/10 backdrop-blur-md p-10 rounded-[3rem] border border-white/20 text-center">
                  <p className="text-5xl font-black mb-2">98%</p>
                  <p className="text-slate-300 font-bold uppercase tracking-widest text-sm">Success Rate</p>
                </div>
                <div className="mt-12 bg-edu-pink p-10 rounded-[3rem] shadow-2xl text-center">
                  <p className="text-5xl font-black mb-2">15+</p>
                  <p className="text-white/80 font-bold uppercase tracking-widest text-sm">Years Exp</p>
                </div>
                <div className="bg-edu-blue p-10 rounded-[3rem] shadow-2xl text-center">
                  <p className="text-5xl font-black mb-2">50+</p>
                  <p className="text-white/80 font-bold uppercase tracking-widest text-sm">Main Branches</p>
                </div>
                <div className="mt-12 bg-white/10 backdrop-blur-md p-10 rounded-[3rem] border border-white/20 text-center">
                  <p className="text-5xl font-black mb-2">10k+</p>
                  <p className="text-slate-300 font-bold uppercase tracking-widest text-sm">Placements</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Carousel */}
      <section className="py-32 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-24">
            <h2 className="font-heading font-black text-5xl text-slate-900 mb-6">Explore Our Categories</h2>
            <div className="h-2 w-24 bg-edu-blue mx-auto rounded-full"></div>
          </div>
          
          <Carousel className="w-full max-w-6xl mx-auto cursor-grab active:cursor-grabbing" opts={{ align: "start", dragFree: true }}>
            <CarouselContent className="-ml-4 py-4">
              {categoriesList.map((cat, idx) => (
                <CarouselItem key={idx} className="pl-4 md:basis-1/2 lg:basis-1/3 p-4">
                  <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
                    <Card className="group hover:-translate-y-2 hover:shadow-2xl hover:shadow-edu-blue/10 transition-all duration-500 border-0 shadow-lg rounded-[2rem] overflow-hidden h-full flex flex-col bg-white">
                      <div className="h-48 relative overflow-hidden bg-slate-100">
                        <img 
                          src={cat.image} 
                          alt={cat.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/0 transition-colors duration-500"></div>
                      </div>
                      <CardContent className="p-8 flex-1 flex flex-col text-center">
                        <h3 className="font-heading font-black text-2xl text-slate-900 mb-3 group-hover:text-edu-blue transition-colors">
                          {cat.title}
                        </h3>
                        <p className="text-slate-500 mb-6 flex-1 text-lg">
                          {cat.desc}
                        </p>
                        <Link to="/courses">
                          <Button className="w-full bg-slate-50 hover:bg-edu-blue text-edu-blue hover:text-white rounded-xl px-6 font-bold shadow-sm transition-colors border-2 border-slate-100 hover:border-edu-blue">
                            Explore
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-edu-blue text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-24">
            <h2 className="font-heading font-black text-5xl md:text-7xl mb-8 tracking-tighter">Success Stories</h2>
            <p className="text-blue-100 text-2xl max-w-2xl mx-auto font-medium">Hear from our students who achieved their dreams through personalized learning.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {testimonials.slice(0, 3).map((t, i) => (
              <motion.div 
                key={t.id} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="bg-white p-12 rounded-[3.5rem] shadow-2xl relative group"
              >
                <div className="absolute -top-8 left-12 w-16 h-16 bg-edu-pink rounded-3xl flex items-center justify-center font-black text-2xl shadow-xl group-hover:rotate-6 transition-transform">
                  {t.avatar}
                </div>
                <div className="pt-8">
                  <p className="text-slate-600 italic text-xl mb-10 leading-relaxed font-medium">"{t.text}"</p>
                  <div className="border-t border-slate-50 pt-8 flex items-center justify-between">
                    <div>
                      <p className="font-black text-2xl text-slate-900">{t.name}</p>
                      <p className="text-edu-blue font-black uppercase tracking-widest text-sm">{t.course}</p>
                    </div>
                    <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-edu-pink">
                      <Heart className="w-6 h-6 fill-current" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer Contact CTA */}
      <section className="py-32 bg-pink-50 ">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto bg-slate-50 p-12 md:p-24 rounded-[4rem] shadow-inner relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-edu-pink/5 rounded-full -mr-48 -mt-48 blur-[100px]"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">
              <div>
                <span className="text-edu-blue font-black uppercase tracking-[0.4em] text-xs block mb-8">Get In Touch</span>
                <h2 className="font-heading font-black text-5xl md:text-7xl text-slate-900 mb-10 tracking-tighter">Ready to Start Your Journey?</h2>
                <div className="space-y-10">
                  <div className="flex items-center gap-8 group">
                    <div className="w-16 h-16 bg-white rounded-[1.5rem] flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform text-edu-pink">
                      <MapPin className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-black text-xl text-slate-900 mb-1">Our Campus</h4>
                      <p className="text-slate-500 font-medium">123 Education Lane, Knowledge City, Maharashtra</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-8 group">
                    <div className="w-16 h-16 bg-white rounded-[1.5rem] flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform text-edu-blue">
                      <Phone className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-black text-xl text-slate-900 mb-1">Call for Counseling</h4>
                      <p className="text-edu-pink font-black text-2xl">+91 98765 43210</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-white p-10 md:p-14 rounded-[3.5rem] shadow-2xl border border-slate-100">
                <ContactForm title="Book a Free Counseling Session" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
