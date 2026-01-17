import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Gallery({ images }) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div className="relative w-full h-[26rem] overflow-hidden rounded-2xl shadow-xl mb-8">
      <motion.img
        key={index}
        src={images[index]}
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full h-full object-cover"
      />

      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-slate-800/70 px-3 py-2 rounded-full shadow"
      >
        ‹
      </button>

      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 dark:bg-slate-800/70 px-3 py-2 rounded-full shadow"
      >
        ›
      </button>
    </div>
  );
}
