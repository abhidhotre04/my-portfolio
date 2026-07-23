"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="bg-[#0f172a] text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center mb-12"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >

          <div>
            <h3 className="text-3xl font-semibold mb-6 text-blue-400">
              Who am I?
            </h3>

            <p className="text-gray-300 leading-8">
              Hi, I'm <strong>Abhishek Dhotre</strong>, currently pursuing an
              <strong> MSc in Data Science</strong>. I enjoy solving
              real-world problems using Python, data analytics, machine
              learning, and backend development.
            </p>

            <p className="text-gray-300 leading-8 mt-5">
              My goal is to build intelligent applications that create
              meaningful impact. I love learning new technologies,
              working on challenging projects, and continuously improving
              my technical skills.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5">

            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <h1 className="text-4xl font-bold text-blue-400">10+</h1>
              <p className="mt-2">Projects</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <h1 className="text-4xl font-bold text-blue-400">15+</h1>
              <p className="mt-2">Skills</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <h1 className="text-4xl font-bold text-blue-400">5+</h1>
              <p className="mt-2">Certificates</p>
            </div>

            <div className="bg-slate-800 rounded-xl p-6 text-center">
              <h1 className="text-4xl font-bold text-blue-400">2026</h1>
              <p className="mt-2">MSc Graduation</p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}