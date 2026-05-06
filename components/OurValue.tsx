"use client";

import { motion } from "framer-motion";

export default function OurValue() {
  return (
    <section 
      className="relative min-h-[100vh] flex flex-col justify-center items-center px-6 py-24 overflow-hidden text-center w-full bg-cover bg-center"
      style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=2940&auto=format&fit=crop")' }}
    >
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="w-[90vw] max-w-[600px] z-10 bg-white rounded-full aspect-square flex flex-col items-center justify-center p-8 md:p-16 shadow-2xl relative mx-auto"
      >
        <span className="text-[#E87722] font-inter font-bold text-sm tracking-[0.2em] uppercase mb-4 block">
          Our Value
        </span>
        <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-6 leading-tight px-4">
          Therapy for Everyone
        </h2>
        
        <p className="font-inter text-base md:text-lg text-[#1A1A1A]/80 mb-10 max-w-[400px] mx-auto font-light leading-relaxed">
          A safe and welcoming space for individuals, couples, families, and young minds seeking support.
        </p>

        <div className="flex justify-center w-full">
          <a
            href="#about"
            className="font-inter bg-[#1A6B5A] text-white px-8 py-3 rounded-full font-medium shadow-md hover:bg-[#124d40] transition-all transform hover:-translate-y-1 inline-flex items-center"
          >
            Discover More
          </a>
        </div>
      </motion.div>
    </section>
  );
}
