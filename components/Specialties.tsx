"use client";

import { motion } from "framer-motion";
import { Brain, Heart, Baby, Briefcase, SmilePlus, Users } from "lucide-react";

const specialties = [
  {
    icon: <Brain className="w-8 h-8 text-sage" />,
    title: "Anxiety & Depression",
    description: "Including panic attacks and emotional overwhelm.",
  },
  {
    icon: <Users className="w-8 h-8 text-sage" />,
    title: "Couples Counseling",
    description: "Rebuilding connection and communication.",
  },
  {
    icon: <Baby className="w-8 h-8 text-sage" />,
    title: "Children & Adolescents",
    description: "Safe space for young minds to grow.",
  },
  {
    icon: <Briefcase className="w-8 h-8 text-sage" />,
    title: "Career Counseling",
    description: "Clarity and direction at every stage.",
  },
  {
    icon: <SmilePlus className="w-8 h-8 text-sage" />,
    title: "Emotional Regulation",
    description: "Managing feelings with practical tools.",
  },
  {
    icon: <Heart className="w-8 h-8 text-sage" />,
    title: "Relationship Counseling",
    description: "Healing and strengthening bonds.",
  },
];

export default function Specialties() {
  return (
    <section id="specialties" className="py-24 px-6 md:px-12 bg-[#F9FAFB]">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-16 overflow-hidden"
        >
          <span className="text-[#FF8C61] font-medium text-sm tracking-widest uppercase mb-4 block">Our Services</span>
          <h2 className="font-inter text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4">
            Areas of Practice
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Providing tailored support for a variety of life's challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-hidden">
          {specialties.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-gray-100 group"
            >
              <div className="bg-[#E6F0EF] w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary-green transition-colors">
                {/* Clone the icon to change color on hover if it was a custom icon, but we can just use tailwind group-hover */}
                <div className="text-primary-green group-hover:text-white transition-colors">
                  {item.icon}
                </div>
              </div>
              <h3 className="font-inter text-xl font-semibold text-[#1A1A1A] mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
