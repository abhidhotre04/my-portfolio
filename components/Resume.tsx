"use client";

import { motion } from "framer-motion";
import { Download, FileText } from "lucide-react";

export default function Resume() {
  return (
    <section
      id="resume"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Resume
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="bg-slate-900 rounded-3xl border border-slate-800 p-10 text-center"
        >

          <FileText
            size={80}
            className="mx-auto text-blue-500 mb-6"
          />

          <h3 className="text-3xl font-bold mb-4">
            Abhishek Dhotre Resume
          </h3>

          <p className="text-gray-400 mb-8">
            Download my latest resume containing my education,
            projects, skills, certifications and achievements.
          </p>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-3 bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-full transition"
          >
            <Download size={20} />
            Download Resume
          </a>

        </motion.div>

      </div>
    </section>
  );
}