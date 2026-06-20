import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  // Monitor scroll height to add backdrop styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Projects", path: "/projects" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-90 transition-luxury border-b ${
          isScrolled 
            ? "glass-nav py-4 border-white/5 shadow-2xl" 
            : "bg-transparent py-6 border-white/0"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none">
            <div className="relative w-8 h-8 flex items-center justify-center">
              {/* Premium abstract truss logo structure */}
              <div className="absolute w-full h-[1px] bg-gold rotate-45 transform origin-center transition-transform group-hover:rotate-[225deg] duration-700" />
              <div className="absolute w-full h-[1px] bg-gold -rotate-45 transform origin-center transition-transform group-hover:-rotate-[225deg] duration-700" />
              <div className="absolute w-full h-[1px] bg-concrete-dark top-0" />
              <div className="absolute w-full h-[1px] bg-concrete-dark bottom-0" />
              <div className="absolute w-[1px] h-full bg-concrete-dark left-0" />
              <div className="absolute w-[1px] h-full bg-concrete-dark right-0" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg tracking-[0.25em] text-white font-medium uppercase leading-none">
                Truss
              </span>
              <span className="text-[9px] tracking-[0.4em] text-gold uppercase mt-1 leading-none font-light">
                Architects
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative text-xs uppercase tracking-widest font-light transition-colors py-2 focus:outline-none hover:text-gold ${
                    isActive ? "text-gold font-medium" : "text-concrete-light/80"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-0 left-0 w-full h-[1px] bg-gold"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Hamburguer Action */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-concrete-light hover:text-gold transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-80 bg-charcoal-deep/98 flex flex-col justify-center px-8"
          >
            {/* Grid Line Decors */}
            <div className="absolute inset-0 grid grid-cols-3 gap-0 opacity-5 pointer-events-none">
              <div className="border-r border-gold h-full" />
              <div className="border-r border-gold h-full" />
              <div className="h-full" />
            </div>

            <nav className="flex flex-col gap-6 relative z-10">
              {navLinks.map((link, idx) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) =>
                      `text-3xl font-serif font-light tracking-widest uppercase transition-colors hover:text-gold ${
                        isActive ? "text-gold" : "text-white"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-16 pt-8 border-t border-white/5 flex flex-col gap-4 text-xs tracking-widest text-concrete uppercase font-light relative z-10"
            >
              <span>Designing Spaces. Creating Experiences.</span>
              <span className="text-gold">info@trussarchitects.com</span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
