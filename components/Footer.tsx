"use client";

import { Camera, Briefcase, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1A6B5A] text-white pt-16 pb-8 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Col 1: Logo */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="flex flex-col">
                <div className="flex items-center">
                  <span className="font-inter text-3xl font-bold text-white leading-none">K Point</span>
                </div>
              </div>
            </div>
            <p className="text-white/80 font-inter text-sm font-light mt-4 leading-relaxed">
              Premier Psychology Practice in Chennai. <br />
              Providing professional counseling with 13+ years of experience.
            </p>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="font-inter font-bold text-[#E87722] tracking-wider uppercase mb-6 text-sm">Services</h4>
            <ul className="space-y-3 font-inter font-light text-white/80 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Individual Therapy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Couples Counseling</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Children & Adolescents</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Career Counseling</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Emotional Regulation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Relationship Counseling</a></li>
            </ul>
          </div>

          {/* Col 3: Navigation */}
          <div>
            <h4 className="font-inter font-bold text-[#E87722] tracking-wider uppercase mb-6 text-sm">Navigation</h4>
            <ul className="space-y-3 font-inter font-light text-white/80 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div>
            <h4 className="font-inter font-bold text-[#E87722] tracking-wider uppercase mb-6 text-sm">Newsletter</h4>
            <p className="font-inter font-light text-white/80 text-sm mb-4">
              Stay updated on mental wellness tips.
            </p>
            <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); alert("Signed up!"); }}>
              <input 
                type="email" 
                placeholder="Your email address" 
                required
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-[#E87722]"
              />
              <button 
                type="submit"
                className="w-full bg-[#E87722] text-white px-4 py-3 rounded-lg font-bold hover:bg-[#c46119] transition-colors"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#E87722] transition-colors"><Camera size={18} /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#E87722] transition-colors"><Briefcase size={18} /></a>
            <a href="https://wa.me/919841407561" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#E87722] transition-colors"><MessageCircle size={18} /></a>
          </div>
          <p className="font-inter text-sm text-white/60 font-light">
            © {new Date().getFullYear()} K Point. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
