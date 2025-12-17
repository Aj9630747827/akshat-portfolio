'use client';
import { motion } from "framer-motion";

const skills = [
  "React", "Next.js", "Tailwind CSS", "Framer Motion",
  "Shopify", "JavaScript", "Node.js", "MongoDB"
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 text-center">
      <h2 className="text-4xl font-bold mb-10">Skills</h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.1 }}
            className="px-6 py-3 bg-card rounded-xl border border-white/10"
          >
            {skill}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
