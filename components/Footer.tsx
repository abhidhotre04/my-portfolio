"use client";

import { Heart } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-slate-800 text-white py-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          <div>
            <h2 className="text-2xl font-bold">
              Abhishek<span className="text-blue-500">.</span>
            </h2>

            <p className="text-gray-400 mt-2">
              Data Scientist • Data Analyst • Python Developer
            </p>
          </div>

          <div className="flex gap-6 text-2xl">

            <a
              href="https://github.com/abhidhotre04"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="hover:text-blue-500 transition" />
            </a>

            <a
              href="https://linkedin.com/in/abhishekdhotre02"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="hover:text-blue-500 transition" />
            </a>

          </div>

        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-gray-400">

          Made with <Heart className="inline text-red-500" size={16} /> by
          <span className="text-white font-semibold"> Abhishek Dhotre</span>

        </div>

      </div>
    </footer>
  );
}