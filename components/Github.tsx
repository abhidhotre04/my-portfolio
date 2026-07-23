"use client";

import { motion } from "framer-motion";

export default function Github() {
  return (
    <section
      id="github"
      className="bg-slate-950 text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-center mb-16"
        >
          GitHub Statistics
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">

          <img
            src="https://github-readme-stats.vercel.app/api?username=abhidhotre04&show_icons=true&theme=tokyonight"
            alt="GitHub Stats"
            className="rounded-xl"
          />

          <img
            src="https://github-readme-stats.vercel.app/api/top-langs/?username=abhidhotre04&layout=compact&theme=tokyonight"
            alt="Top Languages"
            className="rounded-xl"
          />

        </div>

      </div>
    </section>
  );
}