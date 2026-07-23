"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { certificates } from "../data/certificates";

export default function Certificates() {
  return (
    <section
      id="certificates"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl font-bold text-center mb-16"
        >
          Certifications
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">

          {certificates.map((certificate, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800"
            >
              <Image
                src={certificate.image}
                alt={certificate.title}
                width={600}
                height={400}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">

                <h3 className="text-xl font-semibold">
                  {certificate.title}
                </h3>

                <p className="text-gray-400 mt-2">
                  {certificate.issuer}
                </p>

              </div>
            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}