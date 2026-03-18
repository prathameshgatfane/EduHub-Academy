import React from "react";
import { motion } from "framer-motion";
import ContactForm from "@/components/ContactForm"; // Ensure this component is also converted to JS/JSX
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  { icon: MapPin, title: "Address", text: "123, Education Lane, Knowledge City, Maharashtra 411001" },
  { icon: Phone, title: "Phone", text: "+91 98765 43210" },
  { icon: Mail, title: "Email", text: "info@eduhubacademy.com" },
  { icon: Clock, title: "Working Hours", text: "Mon - Sat: 8:00 AM - 8:00 PM" },
];

const Contact = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-edu-red-brown pt-40 pb-20 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="font-heading font-black text-5xl md:text-7xl mb-6 tracking-tighter"
          >
            Let's <span className="text-edu-pink">Connect</span>
          </motion.h1>
          <p className="text-orange-50 text-xl max-w-2xl mx-auto font-light">
            Have questions? We're here to help you navigate your educational journey.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-24 bg-slate-50 dark:bg-slate-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div className="space-y-12">
              <div>
                <h2 className="font-heading font-bold text-4xl text-slate-900 dark:text-white mb-8 border-l-8 border-edu-blue pl-6">Contact Information</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {contactInfo.map((c, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, y: 20 }} 
                      whileInView={{ opacity: 1, y: 0 }} 
                      viewport={{ once: true }} 
                      transition={{ delay: i * 0.1 }}
                      className="bg-white dark:bg-slate-900 p-6 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-800 group hover:border-edu-blue transition-colors"
                    >
                      <div className="w-12 h-12 bg-edu-blue/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-edu-blue transition-colors">
                        <c.icon className="w-6 h-6 text-edu-blue group-hover:text-white transition-colors" />
                      </div>
                      <h3 className="font-heading font-bold text-xl text-slate-900 dark:text-white mb-2">{c.title}</h3>
                      <p className="text-slate-500 font-medium leading-relaxed">{c.text}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              
              {/* Map Placeholder */}
              <div className="bg-slate-200 dark:bg-slate-800 rounded-[2.5rem] h-64 flex items-center justify-center text-slate-400 border-2 border-dashed border-slate-300 dark:border-slate-700 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-edu-blue/5 to-edu-pink/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="flex flex-col items-center relative z-10">
                  <div className="w-16 h-16 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-xl mb-4 group-hover:scale-110 transition-transform">
                    <MapPin className="w-8 h-8 text-edu-pink" />
                  </div>
                  <p className="font-black uppercase tracking-widest text-sm">Knowledge City, Pune</p>
                </div>
              </div>
            </div>

            {/* Contact Form Component */}
            <div className="bg-white dark:bg-slate-900 p-10 md:p-14 rounded-[3rem] shadow-2xl border border-slate-100 dark:border-slate-800">
              <ContactForm 
                showClassField 
                showSubjectField 
                title="Book an Appointment" 
                subtitle="Fill the form below and we'll contact you within 24 hours." 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;