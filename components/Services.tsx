"use client";
import { motion } from "framer-motion";

const services = [
  { title: "Frontend", desc: "React, Next.js, Tailwind UI" },
  { title: "Animations", desc: "Framer Motion & micro-interactions" },
  { title: "Production", desc: "Deployed scalable products" }
];

export default function Services() {
  return (
    <section id="services" className="py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="bg-card p-6 rounded-2xl border border-white/10"
          >
            <h3 className="text-xl font-semibold text-primary">{s.title}</h3>
            <p className="mt-3 text-gray-400">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
