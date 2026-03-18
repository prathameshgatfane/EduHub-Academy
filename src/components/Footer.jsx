import { Link } from "react-router-dom";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube, Send } from "lucide-react";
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
      toast({ title: "Subscribed!", description: "You've been added to our newsletter." });
      setEmail("");
    }
  };

  return (
    <footer className="relative bg-blue-700 text-white pt-24 pb-12 overflow-hidden">
      {/* Decorative Gradient Overlay */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-edu-blue via-edu-pink to-edu-red-brown"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-edu-blue/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-edu-pink/5 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* About */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <div className="w-10 h-10 bg-edu-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-900/40">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="font-heading font-black text-2xl tracking-tighter text-white">ClickInnovate<span className="text-edu-pink">Academy</span></span>
            </Link>
            <p className="text-slate-400 leading-relaxed text-lg">
              Setting the standard in industry-led education since 2015. Join our community of 10,000+ high-achievers.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-edu-blue hover:text-white hover:-translate-y-1 transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-heading font-bold text-white text-xl mb-8 border-l-4 border-edu-pink pl-4 leading-none">Navigation</h3>
            <ul className="space-y-4">
              {[
                { to: "/about", label: "About Our Story" },
                { to: "/courses", label: "Professional Courses" },
                { to: "/placements", label: "Placement Statistics" },
                { to: "/knowledge-hub", label: "Free Study Resources" },
                { to: "/contact", label: "Get in Touch" },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-edu-blue hover:translate-x-2 inline-block transition-all duration-300 text-lg">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-heading font-bold text-white text-xl mb-8 border-l-4 border-edu-blue pl-4 leading-none">Connect With Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <MapPin className="w-5 h-5 text-edu-pink" />
                </div>
                <span className="text-lg">123, Education Lane, Knowledge City, Maharashtra 411001</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Phone className="w-5 h-5 text-edu-blue" />
                </div>
                <span className="text-lg font-bold">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                  <Mail className="w-5 h-5 text-edu-red-brown" />
                </div>
                <span className="text-lg">info@clickinnovateacademy.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-heading font-bold text-white text-xl mb-8 border-l-4 border-white pl-4 leading-none">Stay Updated</h3>
            <p className="text-slate-400 mb-6 text-lg">Weekly insights and career opportunities delivered to your inbox.</p>
            <form onSubmit={handleNewsletter} className="relative group">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-slate-600 rounded-2xl h-14 pl-6 pr-16 focus:bg-white/10 transition-all font-bold text-lg"
                required
              />
              <Button type="submit" className="absolute right-1.5 top-1.5 bottom-1.5 bg-edu-blue hover:bg-blue-600 rounded-xl px-4 transition-all">
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white-500 font-medium">
            © {new Date().getFullYear()} <span className="text-pink-400 font-bold">ClickInnovate Academy</span>. Created with excellence.
          </p>
          <div className="flex gap-8 text-sm font-bold uppercase tracking-widest text-slate-600">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;