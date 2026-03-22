import React from "react";
import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock, MessageCircle, Share2, ShieldCheck, Heart } from "lucide-react";

const contactInfo = [
  { icon: MapPin, title: "Our Campus", text: "123, Education Lane, Knowledge City, Maharashtra 411001", color: "bg-edu-pink" },
  { icon: Phone, title: "Call for Inquiry", text: "+91 98765 43210", color: "bg-edu-blue" },
  { icon: Mail, title: "Email Support", text: "info@clickinnovateacademy.com", color: "bg-edu-red-brown" },
  { icon: Clock, title: "Counseling Hours", text: "Mon - Sat: 8:00 AM - 8:00 PM", color: "bg-slate-900" },
];

const Contact = () => {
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
            Get In Touch
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-black text-5xl md:text-8xl mb-8 tracking-tighter leading-tight"
          >
            Let's <span className="text-edu-pink">Connect</span>
          </motion.h1>
          <p className="text-slate-400 text-xl md:text-2xl max-w-2xl mx-auto font-medium leading-relaxed">
            Have questions about your career path? Our expert counselors are ready to guide you.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            <div className="space-y-16">
              <div>
                <span className="text-edu-blue font-black uppercase tracking-[0.4em] mb-6 block text-sm">Find Us</span>
                <h2 className="font-heading font-black text-4xl md:text-6xl text-slate-900 mb-12 tracking-tighter">Contact Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {contactInfo.map((c, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 20 }} 
                      whileInView={{ opacity: 1, y: 0 }} 
                      viewport={{ once: true }} 
                      transition={{ delay: i * 0.1 }}
                      className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 group hover:-translate-y-2 transition-all duration-500 overflow-hidden relative"
                    >
                      <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full -mr-12 -mt-12 group-hover:bg-edu-blue/5 transition-colors"></div>
                      <div className={`w-14 h-14 ${c.color} rounded-2xl flex items-center justify-center mb-8 shadow-lg text-white transition-transform group-hover:rotate-6`}>
                        <c.icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-black text-2xl text-slate-900 mb-3 tracking-tight">{c.title}</h3>
                      <p className="text-slate-500 font-bold text-lg leading-relaxed">{c.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Trust Indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                 <div className="flex items-center gap-6 p-10 bg-edu-blue rounded-[3rem] text-white shadow-2xl">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                       <ShieldCheck className="w-8 h-8" />
                    </div>
                    <div>
                       <p className="font-black text-2xl">100% Secure</p>
                       <p className="text-white/60 font-bold uppercase tracking-widest text-xs">Data Privacy Guaranteed</p>
                    </div>
                 </div>
                 <div className="flex items-center gap-6 p-10 bg-edu-pink rounded-[3rem] text-white shadow-2xl">
                    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center shrink-0">
                       <Heart className="w-8 h-8 fill-current" />
                    </div>
                    <div>
                       <p className="font-black text-2xl">Dedicated Support</p>
                       <p className="text-white/60 font-bold uppercase tracking-widest text-xs">24/7 Student Assistance</p>
                    </div>
                 </div>
              </div>

              {/* Map/Location Section */}
              <div className="relative rounded-[4rem] overflow-hidden shadow-2xl h-96 group">
                <img 
                  src="https://images.unsplash.com/photo-1524666041070-9d87656c25bb?q=80&w=1974&auto=format&fit=crop" 
                  alt="Campus Location" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-slate-900/10 transition-colors duration-500 flex flex-col items-center justify-center text-white text-center p-8">
                  <div className="w-16 h-16 bg-edu-pink rounded-full flex items-center justify-center shadow-2xl mb-6 animate-bounce-short">
                    <MapPin className="w-8 h-8" />
                  </div>
                  <h4 className="font-black text-3xl mb-2 tracking-tighter">Knowledge City, Pune</h4>
                  <p className="text-white/80 font-bold uppercase tracking-[0.2em] text-sm">Main Campus & Corporate Office</p>
                </div>
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="sticky top-44">
              <div className="bg-white p-10 md:p-14 rounded-[4rem] shadow-3xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-edu-blue/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                <ContactForm 
                  showClassField 
                  showSubjectField 
                  title="Book a Free Session" 
                  subtitle="Start your journey with a personalized roadmap from our top mentors." 
                />
                <div className="mt-12 pt-12 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-8">
                   <div className="flex items-center gap-4">
                      <div className="flex -space-x-3">
                         {[1,2,3].map(i => (
                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                               <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Student" />
                            </div>
                         ))}
                      </div>
                      <p className="text-slate-400 font-bold text-sm">Joined by 10k+ Students</p>
                   </div>
                   <div className="flex gap-4">
                      <button className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-edu-blue hover:text-white transition-all shadow-sm">
                         <MessageCircle className="w-5 h-5" />
                      </button>
                      <button className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-edu-pink hover:text-white transition-all shadow-sm">
                         <Share2 className="w-5 h-5" />
                      </button>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;