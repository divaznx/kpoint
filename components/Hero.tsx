"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Hero() {
  return (
    <section 
      className="relative min-h-[100vh] flex flex-col justify-center items-center px-6 pt-20 pb-12 overflow-hidden text-center w-full bg-cover bg-center"
      style={{ backgroundImage: 'url("/images/hero.jpg")' }}
    >
      <div className="absolute inset-0 bg-black/20 z-0"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-[90vw] max-w-[650px] z-10 bg-[#F8F9FA] rounded-full aspect-square flex flex-col items-center justify-center p-8 md:p-16 shadow-2xl relative mt-16 mx-auto"
      >
        <h1 className="font-inter text-[2.5rem] md:text-5xl lg:text-[3.5rem] font-medium text-[#1A1A1A] mb-4 leading-[1.1] tracking-tight px-4 max-w-[500px]">
          Discover your strength with<br/>K Point
        </h1>
        
        <p className="font-inter text-sm md:text-base text-[#1A1A1A]/70 mb-8 max-w-[380px] mx-auto font-light leading-relaxed">
          Providing compassionate care to help you achieve mental peace and well-being.
        </p>

        <div className="flex justify-center w-full">
          <a
            href="https://wa.me/919841407561"
            target="_blank"
            rel="noopener noreferrer"
            className="font-inter bg-[#006A5B] text-white px-8 py-3.5 rounded-full font-medium shadow-md hover:bg-[#005246] transition-all transform hover:-translate-y-1 inline-flex items-center text-sm"
          >
            Book Your Session Now
          </a>
        </div>
      </motion.div>

      {/* Transition to next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#F5F5F5] to-transparent z-10"></div>
    </section>
  );
}
