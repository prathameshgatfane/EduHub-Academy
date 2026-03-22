import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, GraduationCap, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@/context/UserContext";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/placements", label: "Placements" },
  { to: "/gallery", label: "Gallery" },
  { to: "/courses", label: "Courses" },
  { to: "/knowledge-hub", label: "Knowledge Hub" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { searchQuery, setSearchQuery, userType, clearPersonalization } = useUser();
  const location = useLocation();

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed w-full top-0 z-50 transition-all duration-300 
        bg-[#2563eb] ${scrolled ? "py-2 shadow-lg" : "py-4"}`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-14 gap-4">

            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#2563eb] shadow-md">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="hidden sm:block font-black text-xl text-white">
                ClickInnovate<span className="text-[#e5629d]">EduHub</span>
              </span>
            </Link>

            {/* SEARCH BAR */}
            <div className="hidden md:flex items-center flex-1 max-w-md relative">
              <Search className="absolute left-4 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses (JEE, M2...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white rounded-xl py-2.5 pl-11 pr-4 text-sm outline-none"
              />
            </div>

            {/* NAV LINKS */}
            <div className="hidden lg:flex items-center gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`px-4 py-2 rounded-xl text-sm font-bold transition-all
                  ${
                    location.pathname === link.to
                      ? "bg-[#e5629d] text-white"
                      : "text-[#e5629d] hover:text-white hover:bg-[#e5629d]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* USER / LOGIN */}
              {userType ? (
                <div className="flex items-center gap-2 ml-2">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-white rounded-xl">
                    <User className="w-4 h-4 text-[#2563eb]" />
                    <span className="text-xs font-bold text-gray-700">
                      {userType}
                    </span>
                  </div>

                  <button
                    onClick={clearPersonalization}
                    className="p-2 text-white hover:bg-edu-pink rounded-xl"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Link to="/student-login">
                  <Button className="bg-[#e5629d] hover:bg-pink-700 text-white rounded-xl px-4 py-2 text-sm font-bold">
                    Student Login
                  </Button>
                </Link>
              )}
            </div>

            {/* MOBILE BUTTON */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white"
              >
                {isOpen ? <X /> : <Menu />}
              </button>
            </div>

          </div>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className="lg:hidden bg-white shadow-md">
            <div className="flex flex-col p-4 gap-3">

              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full border rounded-xl p-2"
              />

              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="text-[#e5629d] font-bold p-2"
                >
                  {link.label}
                </Link>
              ))}

              <Link to="/student-login">
                <Button className="w-full bg-[#e5629d] text-white">
                  Student Login
                </Button>
              </Link>

            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;