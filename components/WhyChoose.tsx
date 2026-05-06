"use client";

import { motion } from "framer-motion";
import { Target, Brain, Heart, Lock, Users, BriefcaseMedical } from "lucide-react";

const reasons = [
  {
    icon: <Target className="w-6 h-6 text-white" />,
    title: "Personalized Approach",
    desc: "Every session is tailor-made to your unique needs and goals"
  },
  {
    icon: <Brain className="w-6 h-6 text-white" />,
    title: "Evidence-Based Methods",
    desc: "Proven psychological techniques grounded in the latest research"
  },
  {
    icon: <Heart className="w-6 h-6 text-white" />,
    title: "Commitment to Well-being",
    desc: "Your mental and emotional health is the top priority at every session"
  },
  {
    icon: <Lock className="w-6 h-6 text-white" />,
    title: "Trust & Confidentiality",
    desc: "A safe, private environment where your story is always respected"
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    title: "All Age Groups",
    desc: "From children to adults, support for every stage of life"
  },
  {
    icon: <BriefcaseMedical className="w-6 h-6 text-white" />,
    title: "13+ Years Experience",
    desc: "Extensive clinical experience supporting diverse psychological needs"
  }
];

export default function WhyChoose() {
  return (
    <section className="py-24 px-6 md:px-12 bg-[#F5F5F5] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20 relative">
          <div className="w-full md:w-1/2 relative">
            <span className="font-script text-6xl md:text-8xl text-black/[0.03] absolute -top-8 md:-top-12 -left-4 pointer-events-none whitespace-nowrap z-0">
              Why Choose Us
            </span>
            <h2 className="font-inter text-3xl md:text-[2.5rem] leading-tight font-normal text-[#1A1A1A] relative z-10 max-w-md">
              Focusing on you, Your Well-being is Our Priority
            </h2>
          </div>
          
          <div className="w-full md:w-1/2 relative z-10">
            <p className="font-inter text-[#1A1A1A]/70 leading-relaxed font-light mb-6">
              We are dedicated to providing you with compassionate, personalized care that meets your unique needs. Whether you're seeking support through counseling or expert guidance on your journey to wellness, we're here to help you every step of the way.
            </p>
            <a href="#about" className="inline-flex bg-[#006A5B] text-white px-6 py-2.5 rounded-full font-medium shadow-sm hover:bg-[#005246] transition-colors text-sm">
              Learn more
            </a>
          </div>
        </div>

        <div className="w-full border-t border-gray-200 mb-16"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="w-14 h-14 bg-[#FF9F5A] rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                {reason.icon}
              </div>
              <div>
                <h3 className="font-inter text-lg font-medium text-[#1A1A1A] mb-2">
                  {reason.title}
                </h3>
                <p className="font-inter text-[#1A1A1A]/60 text-sm leading-relaxed font-light">
                  {reason.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
