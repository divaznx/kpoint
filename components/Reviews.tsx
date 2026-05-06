"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    text: "Felt truly heard and unjudged for the first time. The team's calm, non-judgmental guidance helped me understand myself in ways I hadn't before.",
  },
  {
    text: "A friend referred me. I left the session feeling genuinely understood and reassured that healing was within reach. The warmth and insight were immediately evident.",
  },
  {
    text: "Came in struggling with anger — walked out with practical tools and a clear path forward. Found the therapist both empathetic and direct.",
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 px-6 md:px-12 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: Illustration */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 flex justify-center"
          >
            {/* SVG Illustration of feedback */}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 400" className="w-full max-w-md h-auto">
              <rect width="500" height="400" fill="transparent"/>
              <path d="M100 150 C 100 80, 200 80, 250 120 C 300 80, 400 80, 400 150 C 400 250, 250 350, 250 350 C 250 350, 100 250, 100 150 Z" fill="#E87722" opacity="0.1"/>
              <circle cx="250" cy="200" r="100" fill="#1A6B5A" opacity="0.05" />
              <rect x="150" y="100" width="200" height="250" rx="20" fill="white" stroke="#1A6B5A" strokeWidth="4" />
              <line x1="180" y1="150" x2="320" y2="150" stroke="#1A6B5A" strokeWidth="4" strokeLinecap="round" />
              <line x1="180" y1="180" x2="280" y2="180" stroke="#1A6B5A" strokeWidth="4" strokeLinecap="round" />
              <line x1="180" y1="210" x2="320" y2="210" stroke="#1A6B5A" strokeWidth="4" strokeLinecap="round" />
              <circle cx="200" cy="270" r="20" fill="#E87722" />
              <path d="M193 270 L198 275 L208 265" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
              <path d="M280 280 L350 320 L330 350 Z" fill="#1A6B5A" opacity="0.8" />
              <circle cx="370" cy="120" r="30" fill="#E87722" opacity="0.8" />
              <path d="M360 120 L365 125 L380 110" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </motion.div>

          {/* Right: Reviews */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2"
          >
            <span className="text-[#E87722] font-playfair italic text-xl mb-4 block">Client Testimonial</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1A1A1A] mb-8">
              Feedback From A Recent Session
            </h2>
            <hr className="border-t-2 border-[#1A6B5A] w-24 mb-10" />

            <div className="space-y-8">
              {reviews.map((review, index) => (
                <div key={index} className="bg-[#F5F5F5] p-8 rounded-2xl relative shadow-sm border border-gray-100">
                  <Quote className="text-[#1A6B5A]/10 w-16 h-16 absolute top-4 right-4 z-0" />
                  <div className="relative z-10">
                    <div className="flex text-yellow-500 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill="currentColor" />
                      ))}
                    </div>
                    <p className="font-inter text-[#1A1A1A]/80 font-light leading-relaxed mb-4 italic">
                      "{review.text}"
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 inline-flex items-center gap-6 bg-[#1A6B5A]/5 px-6 py-4 rounded-xl border border-[#1A6B5A]/20">
              <div>
                <div className="flex text-yellow-500 mb-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="font-inter font-semibold text-[#1A1A1A]">4.9 on Google · 368 Reviews</p>
              </div>
              <a
                href="https://maps.google.com/?cid=9412897351464463914"
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter font-bold text-[#E87722] hover:text-[#c46119] transition-colors border-b-2 border-[#E87722] pb-0.5"
              >
                Read all reviews →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
