import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/placements", label: "Placements" },
  { to: "/companies", label: "Companies" },
  { to: "/gallery", label: "Gallery" },
  { to: "/courses", label: "Courses" },
  { to: "/knowledge-hub", label: "KnowledgeHub" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <>
      

      {/* Main Navbar */}
      <nav className={`fixed w-[95%] left-1/2 -translate-x-1/2 top-4 z-50 glass rounded-2xl transition-all duration-500 ${scrolled ? "py-2 shadow-2xl" : "py-4 shadow-lg"}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-edu-blue rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="font-heading font-black text-xl tracking-tighter text-slate-900">ClickInnovate<span className="text-edu-pink">Academy</span></span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 text-sm font-bold rounded-xl transition-all ${
                    location.pathname === link.to
                      ? "bg-edu-blue text-white shadow-md shadow-blue-200"
                      : "text-slate-600 hover:text-edu-blue hover:bg-edu-blue/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="h-6 w-[1px] bg-slate-200 mx-2"></div>
              <Link to="/student-login">
                <Button className="bg-edu-pink hover:bg-pink-700 text-white rounded-xl px-6 font-bold border-0 shadow-lg shadow-pink-200 transition-all hover:scale-105 active:scale-95">
                  Student Portal
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-slate-800 p-2 hover:bg-slate-100 rounded-xl transition-colors">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden mt-4 bg-white/95 rounded-2xl shadow-2xl border border-slate-100 overflow-hidden mx-2">
            <div className="flex flex-col p-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-4 rounded-xl text-sm font-bold transition-all ${
                    location.pathname === link.to
                      ? "bg-edu-blue text-white"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="grid grid-cols-2 gap-2 mt-4 p-2">
                <Link to="/student-login">
                  <Button className="w-full bg-edu-pink hover:bg-pink-700 text-white rounded-xl font-bold py-6 shadow-lg shadow-pink-100">Student Portal</Button>
                </Link>
                <Link to="/admin">
                  <Button variant="outline" className="w-full border-slate-200 text-slate-600 rounded-xl font-bold py-6">Admin</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
