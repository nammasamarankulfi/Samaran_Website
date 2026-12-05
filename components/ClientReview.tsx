"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

const reviews = [
  { text: "Samaran kulfi taste super! Pure milk flavour 🔥", author: "Praveen" },
  { text: "Paneer very soft & fresh. Worth buying!", author: "Meena" },
  { text: "Best kulfi in our area. Kids love it ❤️", author: "Ravi Kumar" },
  { text: "Quality excellent. Delivery also fast!", author: "Sathish" },
  { text: "Taste perfect. Natural ingredients feel 😍", author: "Keerthana" },
];

export default function ReviewGlassFloat() {
  const [index, setIndex] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  if (!show) return null;

  const current = reviews[index];

  return (
    <div className="fixed bottom-6 left-6 hidden md:block z-50">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white w-64 p-5 rounded-lg shadow-lg border-l-4 border-green-500 relative"
        >
          <button
            onClick={() => setShow(false)}
            className="text-gray-500 hover:text-black absolute top-2 right-3 font-bold cursor-pointer"
            aria-label="Dismiss review"
          >
            <X size={18} />
          </button>
          <h3
            className="font-bold text-gray-900"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Customer Review
          </h3>
          <p
            className="text-gray-700 text-sm mt-2"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            &ldquo;{current.text}&rdquo;
          </p>
          <p className="text-gray-500 text-xs mt-2">– {current.author}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
