"use client";
import { motion } from "framer-motion";

export default function ProjectSlider({ title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-card p-6 rounded-2xl border border-white/10"
    >
      <h3 className="text-xl font-bold text-primary">{title}</h3>
      <p className="mt-3 text-gray-400">{desc}</p>
    </motion.div>
  );
}
