"use client";

import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="w-full relative py-24 bg-[#F5F5F5]">
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#1A1A1A] mb-6 leading-tight">
            Ready to Take the First Step?
          </h2>
          <p className="font-inter text-lg text-gray-600 mb-10">
            Sessions available in-person at Ashok Nagar, Chennai. Hybrid options available.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
              href="https://wa.me/919841407561"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-8 py-4 rounded-full font-medium shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
              <MessageCircle size={20} />
              WhatsApp Us
            </a>
            <a
              href="tel:+919841407561"
              className="flex items-center justify-center gap-2 bg-[#1A6B5A] text-white px-8 py-4 rounded-full font-medium shadow-md hover:bg-[#124d40] transition-all transform hover:-translate-y-1"
            >
              <Phone size={20} />
              +91 98414 07561
            </a>
          </div>
        </motion.div>
        
        {/* Simple Form below */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="bg-white p-8 md:p-12 rounded-3xl shadow-lg border border-gray-100 max-w-2xl mx-auto"
        >
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("We'll call you back shortly!"); }}>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input type="text" id="name" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1A6B5A] bg-gray-50" placeholder="Your Name" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input type="tel" id="phone" required className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1A6B5A] bg-gray-50" placeholder="+91" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label>
              <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#1A6B5A] bg-gray-50 resize-none" placeholder="How can we help you?"></textarea>
            </div>
            <button type="submit" className="w-full bg-[#E87722] text-white px-6 py-4 rounded-xl font-bold hover:bg-[#c46119] transition-colors tracking-wide">
              Request Callback
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
