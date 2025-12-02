import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add shadow when scrolling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`w-full fixed top-4 left-0 z-50 mx-auto max-w-7xl rounded-xl transition-all duration-300
        ${scrolled ? "bg-white/70 dark:bg-black/50 shadow-lg" : "bg-white/30 dark:bg-black/30"}
        backdrop-blur-xl border border-gray-200/60 dark:border-gray-800/60`}
    >
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold dark:text-white">
          BRANDRISE
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10">
          {["Home", "About", "Services", "Packages", "Contact"].map((link) => (
            <Link
              key={link}
              className="relative text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition group"
              to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
            >
              {link}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-black dark:bg-white transition-all group-hover:w-full"></span>
            </Link>
          ))}
          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700 dark:text-gray-200"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white/80 dark:bg-black/70 backdrop-blur-xl border-t border-gray-200/60 dark:border-gray-800/60"
          >
            <div className="flex flex-col px-6 py-6 gap-6">
              {["Home", "Services", "Packages", "Contact"].map((link) => (
                <Link
                  key={link}
                  onClick={() => setOpen(false)}
                  to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                  className="text-gray-700 dark:text-gray-200 hover:text-black dark:hover:text-white transition"
                >
                  {link}
                </Link>
              ))}
              <ThemeToggle />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}