import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { placements, companies } from "@/data/courses";
import { TrendingUp, Users, Building2, Award, Star, CheckCircle, GraduationCap, Briefcase } from "lucide-react";

const placementStats = [
  { icon: TrendingUp, value: "95%", label: "Placement Rate" },
  { icon: Users, value: "5,000+", label: "Students Placed" },
  { icon: Building2, value: "200+", label: "Hiring Partners" },
  { icon: Award, value: "₹18 LPA", label: "Highest Package" },
];

const boardResults = [
  { title: "10th Board Results", scores: ["98.4%", "97.2%", "96.8%"], category: "School" },
  { title: "12th Board Results", scores: ["96.5%", "95.8%", "94.2%"], category: "HSC" },
  { title: "Engineering (M1/M2)", scores: ["100/100", "98/100", "95/100"], category: "Engineering" },
  { title: "CET Percentile", scores: ["99.98", "99.85", "99.72"], category: "CET" },
];

const partners = {
  "JEE Institutes": ["IIT Bombay", "IIT Delhi", "IIT Madras", "BITS Pilani", "NIT Surathkal"],
  "Medical Colleges": ["AIIMS Delhi", "Grant Medical College", "KEM Hospital", "BJMC Pune"],
  "Top Colleges (CET)": ["VJTI Mumbai", "COEP Pune", "PICT Pune", "SPIT Mumbai"],
  "Hiring Companies": ["Google", "Microsoft", "Amazon", "TCS", "Infosys", "Wipro", "L&T", "NVIDIA"],
};

const recentResults = [
  { id: 1, name: "Aarav Sharma", rank: "1st", percentage: "99.2%", course: "12th Science (PCM)" },
  { id: 2, name: "Isha Gupta", rank: "2nd", percentage: "98.8%", course: "10th Boards" },
  { id: 3, name: "Rohan Desai", rank: "AIR 45", percentage: "99.9%", course: "JEE Advanced" },
  { id: 4, name: "Sanya Kapoor", rank: "1st", percentage: "98.5%", course: "Engineering (M1/M2)" },
];

const placementHighlights = [
  { name: "Kavya Iyer", company: "Google", college: "IIT Bombay", package: "₹18 LPA", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2000&auto=format&fit=crop" },
  { name: "Sanjay Gupta", company: "Microsoft", college: "NIT Surathkal", package: "₹15 LPA", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=2000&auto=format&fit=crop" },
  { name: "Pooja Mishra", company: "Amazon", college: "BITS Pilani", package: "₹12 LPA", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=2000&auto=format&fit=crop" },
  { name: "Arjun Reddy", company: "TCS R&D", college: "COEP Pune", package: "₹8 LPA", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2000&auto=format&fit=crop" }
];

const Placements = () => {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden bg-slate-900">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop')`
          }}
        />
        {/* Solid Overlay */}
        <div className="absolute inset-0 bg-edu-blue/90 mix-blend-multiply"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-black text-5xl md:text-8xl text-white mb-8 tracking-tighter drop-shadow-lg"
          >
            Celebrating <span className="text-edu-pink">Excellence</span>
          </motion.h1>
          <p className="text-blue-100 text-xl md:text-2xl max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-md">
            From top board percentages to high-paying tech roles, our students consistently reach the pinnacle of success.
          </p>
        </div>
      </section>

      {/* Results Section - NEW */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-edu-blue font-black uppercase tracking-[0.4em] mb-6 block text-sm">Academic Brilliance</span>
            <h2 className="font-heading font-black text-5xl md:text-7xl text-slate-900 mb-8 tracking-tighter">Recent Results</h2>
            <div className="h-2 w-24 bg-edu-pink mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {recentResults.map((res, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="p-8 border border-slate-100 shadow-xl rounded-[2.5rem] bg-white hover:-translate-y-2 hover:shadow-2xl hover:border-edu-pink/30 transition-all duration-500 group">
                  <div className="w-16 h-16 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-edu-pink mb-6 shadow-sm group-hover:bg-edu-pink group-hover:text-white transition-colors">
                    <Award className="w-8 h-8 fill-current text-edu-pink group-hover:text-white" />
                  </div>
                  <h3 className="font-black text-2xl text-slate-900 mb-2">{res.name}</h3>
                  <p className="text-edu-blue font-bold tracking-widest text-sm mb-6 uppercase">{res.course}</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group-hover:border-edu-blue/20 transition-colors">
                      <span className="text-slate-500 font-bold text-sm uppercase">Rank</span>
                      <span className="font-black text-edu-red-brown text-lg">{res.rank}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-100 group-hover:border-edu-blue/20 transition-colors">
                      <span className="text-slate-500 font-bold text-sm uppercase">Score</span>
                      <span className="font-black text-edu-blue text-lg">{res.percentage}</span>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-24 bg-edu-blue text-white overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 skew-y-3 translate-y-12"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {placementStats.map((s, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }} 
                whileInView={{ opacity: 1, scale: 1 }} 
                className="text-center group"
              >
                <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform backdrop-blur-md border border-white/10">
                  <s.icon className="w-10 h-10 text-edu-pink" />
                </div>
                <div className="font-heading font-black text-4xl md:text-6xl mb-2 tracking-tighter">{s.value}</div>
                <p className="text-blue-100 font-bold uppercase tracking-widest text-sm">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Success Cards */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <span className="text-edu-blue font-black uppercase tracking-[0.4em] mb-4 block text-sm">Alumni Network</span>
            <h2 className="font-heading font-black text-5xl md:text-7xl text-slate-900 mb-6 tracking-tighter">Placement Highlights</h2>
            <div className="h-2 w-24 bg-edu-pink mx-auto rounded-full"></div>
            <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto mt-6">Real people, real success stories. Joining the ranks of global tech leaders and premier institutions.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {placementHighlights.map((p, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.1 }}
              >
                <Card className="border border-slate-100 shadow-xl rounded-[2.5rem] text-center h-full hover:-translate-y-2 hover:shadow-2xl hover:border-edu-blue/30 transition-all duration-500 group bg-white overflow-hidden flex flex-col">
                  <div className="h-48 relative overflow-hidden bg-slate-100">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors duration-500"></div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="font-black text-3xl text-slate-900 mb-6 leading-none">{p.name}</h3>
                    <div className="space-y-3 mb-8 text-left">
                      <div className="flex items-center gap-4 text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 group-hover:border-edu-pink/20 transition-colors">
                        <GraduationCap className="w-8 h-8 text-edu-pink shrink-0" />
                        <span className="font-medium text-sm text-slate-500">Admitted to <br/><span className="text-slate-900 font-bold text-base">{p.college}</span></span>
                      </div>
                      <div className="flex items-center gap-4 text-slate-600 bg-slate-50 p-4 rounded-xl border border-slate-100 group-hover:border-edu-blue/20 transition-colors">
                        <Building2 className="w-8 h-8 text-edu-blue shrink-0" />
                        <span className="font-medium text-sm text-slate-500">Placed at <br/><span className="text-slate-900 font-bold text-base">{p.company}</span></span>
                      </div>
                    </div>
                    <div className="inline-block bg-white text-edu-red-brown font-black text-xl px-8 py-3 rounded-xl border-2 border-edu-red-brown/20 shadow-sm transition-colors mt-auto">
                      {p.package}
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Grid - Categorized */}
      <section className="py-32 bg-slate-50 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-24">
            <span className="text-edu-pink font-black uppercase tracking-[0.4em] mb-6 block text-sm">Strategic Allies</span>
            <h2 className="font-heading font-black text-4xl md:text-6xl text-slate-900 mb-8 tracking-tighter">Our Ecosystem</h2>
          </div>
          
          <div className="space-y-20">
            {Object.entries(partners).map(([category, list], idx) => (
              <div key={category}>
                <div className="flex items-center gap-6 mb-10">
                  <div className="h-0.5 flex-1 bg-slate-200"></div>
                  <h3 className="font-black text-2xl text-edu-blue uppercase tracking-widest">{category}</h3>
                  <div className="h-0.5 flex-1 bg-slate-200"></div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                  {list.map((c, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      className="bg-white rounded-[2.5rem] p-8 flex items-center justify-center h-28 hover:shadow-2xl hover:border-edu-pink hover:-translate-y-1 transition-all border-2 border-slate-100 group overflow-hidden relative"
                    >
                      <span className="font-white text-lg text-slate-500 group-hover:text-edu-blue transition-colors relative z-10 text-center leading-tight">
                        {c}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto p-16 rounded-[4rem] bg-edu-red-brown text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mt-16 blur-3xl"></div>
                <h2 className="text-4xl md:text-6xl font-black mb-8 tracking-tighter">Ready to be our next Success Story?</h2>
                <div className="flex flex-wrap justify-center gap-6">
                    <button className="bg-white text-edu-red-brown hover:bg-edu-pink hover:text-white px-10 py-5 rounded-2xl font-black text-xl shadow-xl transition-all hover:scale-105 active:scale-95">Enroll Professionally</button>
                    <button className="bg-transparent border-2 border-white/40 hover:bg-white/10 px-10 py-5 rounded-2xl font-black text-xl transition-all">Download Brochure</button>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
};

export default Placements;