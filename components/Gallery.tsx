'use client';
import { motion } from "framer-motion";

export default function Gallery() {
  return (
    <section className="py-28 px-6 text-center">
      <h2 className="text-4xl font-bold mb-8">Visual Highlights</h2>
      <motion.div
        animate={{ x: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="text-muted"
      >
        Slideshow / screenshots can go here
      </motion.div>
    </section>
  );
}
