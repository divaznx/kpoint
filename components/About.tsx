"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 items-center overflow-hidden">
          {/* Photo */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full md:w-5/12 flex justify-center"
          >
            <div className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden bg-gray-200 shadow-xl border-4 border-white">
              {/* Using a solid div as placeholder to avoid missing image issues. A real image could be loaded here. */}
              <div className="absolute inset-0 flex items-center justify-center bg-cream/50">
                <p className="text-gray-500 text-sm font-medium px-6 text-center">
                  [ Professional Photo Placeholder ] <br/><br/>
                  <span className="text-xs">Upload portrait to public/avatar.jpg</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full md:w-7/12"
          >
            <span className="text-[#FF8C61] font-medium text-sm tracking-widest uppercase mb-4 block">About K Point</span>
            <h2 className="font-inter text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-6">
              Welcome to K Point
            </h2>
            <div className="space-y-4 text-lg text-charcoal/80 leading-relaxed font-light">
              <p>
                K Point is a premier psychology practice located in Chennai, dedicated to providing exceptional mental health care. Our team of highly qualified professionals brings years of dedicated experience to every consultation.
              </p>
              <p>
                We provide a safe, interactive atmosphere for individuals, couples, children, and adolescents. Every treatment is tailor-made to fit the unique needs of our clients. Our sessions are designed to be an inexplicably delightful and transformative journey for the soul, always kept very close to heart.
              </p>
              <p>
                Our approach is rooted in emotional warmth, practical tools, and a deep, unjudging empathy that helps clients navigate life's challenges with clarity and confidence.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
