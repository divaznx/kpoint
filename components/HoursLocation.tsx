"use client";

import { motion } from "framer-motion";
import { Clock, MapPin } from "lucide-react";

export default function HoursLocation() {
  return (
    <section id="hours-location" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#FF8C61] font-medium text-sm tracking-widest uppercase mb-4 block">Visit Us</span>
          <h2 className="font-inter text-4xl md:text-5xl font-semibold text-[#1A1A1A] mb-4">
            Hours & Location
          </h2>
          <p className="text-lg text-gray-600">
            Conveniently located in Ashok Nagar, Chennai.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 bg-gray-50 rounded-3xl overflow-hidden shadow-md border border-gray-100">
          
          {/* Hours Info */}
          <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 p-10 md:p-16 flex flex-col justify-center"
          >
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary-green/10 flex items-center justify-center text-primary-green">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="font-inter text-2xl font-semibold text-[#1A1A1A]">Clinic Hours</h3>
              </div>
              <ul className="space-y-4 text-gray-700 font-light">
                <li className="flex justify-between border-b border-gray-200 pb-3">
                  <span className="font-medium text-[#1A1A1A]">Monday – Saturday</span>
                  <div className="text-right">
                    <p>9:00 AM – 12:30 PM</p>
                    <p>4:00 PM – 8:00 PM</p>
                  </div>
                </li>
                <li className="flex justify-between pt-2">
                  <span className="font-medium text-[#1A1A1A]">Sunday</span>
                  <span>9:00 AM – 12:30 PM</span>
                </li>
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-primary-green/10 flex items-center justify-center text-primary-green">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="font-inter text-2xl font-semibold text-[#1A1A1A]">Location</h3>
              </div>
              <address className="not-italic text-gray-700 font-light leading-relaxed pl-[3.25rem]">
                <span className="font-medium text-[#1A1A1A] block mb-1">K Point</span>
                19, 37, 12th Ave,<br />
                opposite New Avalon, R.V. Nagar,<br />
                Mettuppalayam, Ashok Nagar,<br />
                Chennai, Tamil Nadu 600083
              </address>
            </div>
          </motion.div>

          {/* Map iframe */}
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 min-h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.874136979261!2d80.2081541!3d13.0436814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5266de60566415%3A0x82a5a54cc8cfb1aa!2sK%20Point!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="K Point Location Map"
              className="w-full h-full object-cover"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
