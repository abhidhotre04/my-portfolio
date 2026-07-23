"use client";

import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6"
    >
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-blue-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold mb-4">
            Abhishek Dhotre
          </h1>

          <TypeAnimation
            sequence={[
              "Data Scientist",
              2000,
              "Data Analyst",
              2000,
              "Python Developer",
              2000,
              "Backend Developer",
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            className="text-3xl text-blue-400 font-semibold"
          />

          <p className="mt-8 text-gray-400 leading-8">
            MSc Data Science student passionate about Artificial Intelligence,
            Data Analytics, Machine Learning, and Backend Development.
          </p>

          <div className="mt-10 flex gap-5">
            <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-full">
              View Projects
            </button>

            <button className="border border-blue-500 px-6 py-3 rounded-full hover:bg-blue-600">
              Download Resume
            </button>
          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src="/profile.png"
            alt="Profile"
            className="w-80 h-80 rounded-full border-4 border-blue-500 object-cover shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
}