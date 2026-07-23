"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function ScrollTop() {

  const [visible, setVisible] = useState(false);

  useEffect(() => {

    const toggle = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", toggle);

    return () => window.removeEventListener("scroll", toggle);

  }, []);

  const scrollTop = () => {

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

  };

  if (!visible) return null;

  return (

    <button
      onClick={scrollTop}
      className="fixed bottom-8 right-8 bg-blue-600 p-4 rounded-full shadow-lg hover:bg-blue-700 transition z-50"
    >
      <ArrowUp />
    </button>

  );

}