'use client';
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-6">
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center mb-16"
      >
        Professional <span className="text-primary">Experience</span>
      </motion.h2>

      <div className="max-w-5xl mx-auto space-y-14">

        {/* ShunyaGlobal */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#1F242A] p-8 rounded-3xl border border-white/10 hover:border-primary/50 transition"
        >
          <span className="absolute -top-4 left-8 bg-primary text-black text-sm px-4 py-1 rounded-full font-semibold">
            Freelance
          </span>

          <h3 className="text-2xl font-semibold text-white mt-4">
            Frontend Developer — ShunyaGlobal
          </h3>

          <p className="mt-4 text-gray-300 leading-relaxed">
            Independently designed, developed, and deployed a modern corporate website
            with smooth animations, responsive layouts, and optimized performance.
            Focused heavily on brand identity, clean UI, and production-ready deployment.
          </p>

          <p className="mt-4 text-sm text-gray-400">
            Tech: Next.js · Tailwind CSS · Framer Motion · Vercel
          </p>
        </motion.div>

        {/* The Specs Company */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative bg-[#1F242A] p-8 rounded-3xl border border-white/10 hover:border-primary/50 transition"
        >
          <span className="absolute -top-4 left-8 bg-primary text-black text-sm px-4 py-1 rounded-full font-semibold">
            Internship
          </span>

          <h3 className="text-2xl font-semibold text-white mt-4">
            Frontend Developer Intern — The Specs Company
          </h3>

          <p className="mt-4 text-gray-300 leading-relaxed">
            Worked on a high-traffic Shopify production website, contributing to
            3D Try-On features, UI/UX enhancements, responsive design, and performance
            optimization. Reduced page load time by 25% while improving engagement.
          </p>

          <p className="mt-4 text-sm text-gray-400">
            Tech: Shopify · Liquid · JavaScript · Performance Optimization
          </p>
        </motion.div>

      </div>
    </section>
  );
}
