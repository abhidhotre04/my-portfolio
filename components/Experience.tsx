"use client";

import { motion } from "framer-motion";
import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Experience
        </motion.h2>

        <div className="space-y-8">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-slate-900 rounded-2xl border border-slate-800 p-8 hover:border-blue-500 transition"
            >

              <div className="flex flex-col md:flex-row md:justify-between">

                <div>

                  <h3 className="text-2xl font-bold">
                    {exp.role}
                  </h3>

                  <p className="text-blue-400 mt-2">
                    {exp.company}
                  </p>

                </div>

                <span className="text-gray-400 mt-4 md:mt-0">
                  {exp.duration}
                </span>

              </div>

              <p className="text-gray-300 mt-6">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-3 mt-6">

                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="bg-blue-600 px-3 py-1 rounded-full text-sm"
                  >
                    {tech}
                  </span>
                ))}

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}