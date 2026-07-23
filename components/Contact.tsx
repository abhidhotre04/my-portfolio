"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section
      id="contact"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Contact Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12">

          {/* Left Side */}

          <div>

            <h3 className="text-3xl font-semibold mb-8">
              Let's Connect 👋
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <Mail className="text-blue-500" />
                <span>abhidhotre04@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-blue-500" />
                <span>+91 9082198903</span>
              </div>

              <div className="flex items-center gap-4">
                <FaGithub className="text-blue-500" />
                <span>github.com/abhidhotre</span>
              </div>

              <div className="flex items-center gap-4">
                <FaLinkedin className="text-blue-500" />
                <span>linkedin.com/in/abhidhotre04</span>
              </div>

              <div className="flex items-center gap-4">
                <MapPin className="text-blue-500" />
                <span>Mumbai, India</span>
              </div>

            </div>

          </div>

          {/* Right Side */}

          <form className="space-y-5">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-slate-900 p-4 rounded-lg outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-slate-900 p-4 rounded-lg outline-none"
            />

            <textarea
              placeholder="Your Message"
              rows={6}
              className="w-full bg-slate-900 p-4 rounded-lg outline-none"
            />

            <button
              className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}