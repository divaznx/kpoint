"use client";

import { useState, useEffect } from "react";
import { Menu, X, Camera, Briefcase, MessageCircle, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Scrolled state for styling
      setIsScrolled(currentScrollY > 20);

      // Visibility state for hide-on-scroll
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false); // Scrolling down
      } else {
        setIsVisible(true); // Scrolling up
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Services", href: "#specialties" },
    { name: "Packages", href: "#" },
    { name: "Contact", href: "#contact" },
    { name: "About", href: "#about" },
  ];

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-500 ease-in-out ${
        isVisible ? "top-0" : "-top-32"
      }`}
    >
      {/* Top Banner */}
      <div className={`w-full bg-[#1A6B5A] text-white text-xs sm:text-sm flex justify-center items-center gap-2 transition-all duration-500 overflow-hidden ${
        isScrolled ? "h-0 opacity-0" : "h-8 opacity-100 py-2 px-4"
      }`}>
        <span className="font-light tracking-wide">Begin Your Path to Healing with K Point</span>
        <a href="#contact" className="text-[#E87722] hover:text-white transition-colors flex items-center gap-1 font-medium tracking-wide ml-1">
          Contact <ArrowRight size={14} />
        </a>
      </div>

      {/* Main Navbar */}
      <nav
        className={`w-full transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-2" : "bg-white py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center"
          >
            <span className="font-inter text-2xl font-bold text-[#1A1A1A] tracking-tight">K Point</span>
          </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          <nav className="flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  link.name === "Home" ? "text-[#E87722]" : "text-[#1A1A1A] hover:text-[#1A6B5A]"
                }`}
              >
                {link.name} {link.name === "Services" && "▼"}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3 ml-4">
            {/* Phone */}
            <a href="tel:+919841407561" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#1A6B5A] hover:bg-gray-50 transition-colors shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
            </a>
            {/* Instagram */}
            <a href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#1A6B5A] hover:bg-gray-50 transition-colors shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            {/* LinkedIn */}
            <a href="#" className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-[#1A6B5A] hover:bg-gray-50 transition-colors shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="#contact" className="bg-[#006A5B] text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-[#005246] transition-colors ml-2 shadow-sm">
              Book Now
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-charcoal"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-lg py-4 px-6 flex flex-col gap-4 lg:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-lg font-medium ${link.name === "Home" ? "text-[#E87722]" : "text-[#1A1A1A]"}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex gap-4 mt-2">
              <a href="https://wa.me/919841407561" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-[#1A6B5A]"><MessageCircle size={20} /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-[#1A6B5A]"><Briefcase size={20} /></a>
            </div>
            <a href="https://wa.me/919841407561" target="_blank" rel="noopener noreferrer" className="bg-[#1A6B5A] text-white text-center px-6 py-3 rounded-full font-medium hover:bg-[#124d40] transition-colors mt-2" onClick={() => setMobileMenuOpen(false)}>
              Book Now
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
      </nav>
    </header>
  );
}
