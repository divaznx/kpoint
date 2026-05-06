"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const services = [
  {
    type: "photo",
    image: "/images/services-1.jpg", // Individual therapy
  },
  {
    type: "card",
    title: "Individual Therapy",
    desc: "Personalized support to overcome anxiety, depression, and life's challenges.",
  },
  {
    type: "photo",
    image: "/images/services-2.jpg", // Couples counseling
  },
  {
    type: "card",
    title: "Couples Counseling",
    desc: "Rebuild connection, improve communication, and navigate challenges together.",
  },
  {
    type: "card",
    title: "Children & Adolescents",
    desc: "A nurturing space for young minds to grow, express, and thrive.",
  },
  {
    type: "photo",
    image: "/images/services-3.jpg", // Children playing/learning
  },
  {
    type: "card",
    title: "Career Counseling",
    desc: "Clarity, direction, and confidence at every stage of your professional journey.",
  },
  {
    type: "photo",
    image: "/images/services-4.jpg", // Career/Team meeting
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-[#F5F5F5] w-full overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 h-auto">
        {services.map((item, index) => {
          // Calculate if the item should slide from left or right
          const isLeftHalf = (index % 4) < 2;
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: isLeftHalf ? -50 : 50, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: (index % 4) * 0.1 }}
              className="w-full aspect-square relative group"
            >
              {item.type === "card" ? (
                <div className="w-full h-full bg-[#1A6B5A] p-8 lg:p-10 flex flex-col justify-center text-white rounded-[2rem] transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-[#1A6B5A]/20">
                  <h3 className="font-playfair text-2xl lg:text-3xl font-bold mb-4">
                    {item.title}
                  </h3>
                  <p className="font-inter text-white/90 font-light mb-8 leading-relaxed text-sm lg:text-base">
                    {item.desc}
                  </p>
                  <div className="mt-auto">
                    <a href="#contact" className="font-inter font-semibold text-sm inline-block border-b border-white pb-0.5 hover:text-[#E87722] hover:border-[#E87722] transition-colors">
                      Learn more
                    </a>
                  </div>
                </div>
              ) : (
                <div className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-sm">
                  <div 
                    className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                    style={{ backgroundImage: `url(${item.image})` }}
                  />
                  {/* Subtle inner shadow overlay for premium feel */}
                  <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0 rounded-[2rem] pointer-events-none" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
