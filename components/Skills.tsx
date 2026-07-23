"use client";

import { Code2, Database, Brain, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { skillCategories } from "../data/skills";

const icons = {
  Programming: <Code2 className="text-blue-400" size={35} />,
  "Data Science": <Brain className="text-purple-400" size={35} />,
  Database: <Database className="text-green-400" size={35} />,
  Tools: <Wrench className="text-yellow-400" size={35} />,
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-slate-900 rounded-2xl p-6 border border-slate-800 hover:border-blue-500 transition"
            >
              <div className="mb-4">
                {icons[category.title as keyof typeof icons]}
              </div>

              <h3 className="text-2xl font-semibold mb-5">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3">

                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-slate-800 px-3 py-2 rounded-full text-sm hover:bg-blue-600 transition"
                  >
                    {skill}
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