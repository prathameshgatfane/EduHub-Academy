import { Link } from "react-router-dom";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Send, ChevronRight, ShieldCheck, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Footer = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email) {
      toast({ 
        title: "Welcome to the Community!", 
        description: "You've successfully subscribed to our newsletter.",
        style: {
          backgroundColor: '#2563eb', // edu-blue
          color: 'white',
          borderRadius: '1.5rem',
        }
      });
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-edu-blue text-white pt-32 pb-12 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-edu-pink"></div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/20 rounded-full -mr-64 -mt-64 blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-edu-pink/20 rounded-full -ml-48 -mb-48 blur-[100px]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          
          {/* Brand Identity - ClickInnovateEduhub */}
          <div className="space-y-10">
            <Link to="/" className="flex items-center gap-3 group w-fit">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-edu-blue shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                <GraduationCap className="w-7 h-7" />
              </div>
              <span className="font-heading font-black text-3xl tracking-tighter text-white drop-shadow-lg">
                Click<span className="text-edu-pink">Innovate</span>Eduhub
              </span>
            </Link>
            <p className="text-slate-200 leading-loose text-lg font-medium">
              Empowering the next generation of leaders through industry-standard education and personalized mentorship since 2015.
            </p>
            {/* Colorful Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-facebook hover:shadow-lg hover:shadow-facebook/25 hover:-translate-y-1 transition-all duration-500 group">
                <Facebook className="w-5 h-5 text-[#1877F2]" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-twitter hover:shadow-lg hover:shadow-twitter/25 hover:-translate-y-1 transition-all duration-500 group">
                <Twitter className="w-5 h-5 text-[#1DA1F2]" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-instagram hover:shadow-lg hover:shadow-instagram/25 hover:-translate-y-1 transition-all duration-500 group">
                <Instagram className="w-5 h-5 text-gradient-to-r from-[#E4405F] to-[#F77737] bg-gradient-to-r from-[#E4405F] to-[#F77737] p-0.5 rounded-lg" />
              </a>
              <a href="#" className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center hover:bg-white hover:text-youtube hover:shadow-lg hover:shadow-youtube/25 hover:-translate-y-1 transition-all duration-500 group">
                <Youtube className="w-5 h-5 text-[#FF0000]" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-heading font-black text-white text-xl mb-10 uppercase tracking-[0.2em] flex items-center gap-3">
              <div className="w-2 h-2 bg-edu-pink rounded-full animate-pulse"></div>
              Quick Links
            </h3>
            <ul className="space-y-5">
              {[
                { to: "/about", label: "Our Story" },
                { to: "/courses", label: "Course Catalog" },
                { to: "/placements", label: "Results & Placements" },
                { to: "/knowledge-hub", label: "Learning Resources" },
                { to: "/contact", label: "Join the Academy" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="flex items-center group text-slate-300 hover:text-white transition-all duration-300 text-lg font-bold hover:translate-x-2">
                    <ChevronRight className="w-5 h-5 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all text-edu-pink mr-2" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Campus Location */}
          <div>
            <h3 className="font-heading font-black text-white text-xl mb-10 uppercase tracking-[0.2em] flex items-center gap-3">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              Contact Us
            </h3>
            <ul className="space-y-8">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20 text-edu-pink">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-lg text-slate-200 font-medium">123, Education Lane, Knowledge City, Pune 411001</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20 text-edu-blue">
                  <Phone className="w-5 h-5" />
                </div>
                <span className="text-lg font-black text-white">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0 border border-white/20 text-edu-red-brown">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-lg text-slate-200 font-medium">info@clickinnovateeduhub.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h3 className="font-heading font-black text-white text-xl mb-10 uppercase tracking-[0.2em] flex items-center gap-3">
              <div className="w-2 h-2 bg-edu-pink rounded-full animate-pulse"></div>
              Newsletter
            </h3>
            <p className="text-slate-200 mb-8 text-lg font-medium leading-relaxed">Join 5,000+ students receiving weekly career insights and free study materials.</p>
            <form onSubmit={handleNewsletter} className="relative group">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/70 rounded-2xl h-16 pl-6 pr-20 focus:bg-white/20 focus:ring-4 focus:ring-edu-pink/20 transition-all font-bold text-lg"
                required
              />
              <Button type="submit" className="absolute right-2 top-2 bottom-2 bg-white hover:bg-edu-pink text-edu-blue rounded-xl px-5 shadow-xl hover:shadow-2xl hover:shadow-pink-500/30 transition-all hover:scale-105 active:scale-95 font-bold">
                Subscribe
              </Button>
            </form>
            <div className="mt-8 flex items-center gap-4 text-slate-300 font-black text-[10px] uppercase tracking-[0.2em]">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              No Spam Guaranteed
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-10">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <p className="text-slate-300 font-bold text-sm tracking-tight text-center md:text-left leading-relaxed">
              © {new Date().getFullYear()} <span className="text-edu-pink font-black">ClickInnovateEduhub</span>. All rights reserved. 
              <span className="hidden md:inline mx-3 text-white/50">|</span> 
              Built with excellence in Maharashtra.
            </p>
            <div className="flex items-center gap-3 px-6 py-2 bg-white/10 rounded-full border border-white/20">
              <Award className="w-4 h-4 text-edu-pink" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-200">ISO 9001:2015 Certified</span>
            </div>
          </div>
          <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">
            <a href="#" className="hover:text-edu-pink transition-colors hover:underline">Privacy Policy</a>
            <a href="#" className="hover:text-edu-pink transition-colors hover:underline">Terms of Service</a>
            <a href="#" className="hover:text-edu-pink transition-colors hover:underline">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
