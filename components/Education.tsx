"use client";

import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const education = [
  {
    degree: "M.Sc. Data Science",
    college: "SIES College, Mumbai",
    year: "2025 - Present",
    description:
      "Pursuing a Master's degree with a focus on Data Science, Machine Learning, Data Analytics, and AI.",
  },
  {
    degree: "B.Sc. Computer Science",
    college: "Vivekanand Education Society's College (VES), Mumbai",
    year: "2022 - 2025",
    description:
      "Graduated with a strong foundation in programming, databases, software development, and data analysis.",
  },
];

export default function Education() {
  return (
    <section id="education" className="bg-slate-950 text-white py-24 px-6">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-5xl font-bold text-center mb-16">
          Education
        </h2>

        <div className="relative border-l-2 border-blue-500 pl-8">

          {education.map((item, index) => (
            <motion.div
              key={index}
              className="mb-12 relative"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute -left-12 bg-blue-600 p-3 rounded-full">
                <GraduationCap size={20} />
              </div>

              <h3 className="text-2xl font-semibold">
                {item.degree}
              </h3>

              <p className="text-blue-400">
                {item.college}
              </p>

              <p className="text-gray-400 mb-3">
                {item.year}
              </p>

              <p className="text-gray-300">
                {item.description}
              </p>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}