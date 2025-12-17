'use client';
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "FinGenius",
    desc: "AI-powered finance tracker that analyzes income, expenses, and spending patterns to deliver smart budgeting insights.",
    tech: "Next.js • Tailwind • Gemini AI • Prisma • PostgreSQL",
    link: "https://fingenius-phi.vercel.app/"
  },
  {
    title: "ChitChat",
    desc: "Real-time chat platform with secure authentication, live user presence, and multi-room messaging.",
    tech: "React • Node.js • Socket.io • MongoDB",
    link: "https://chitchat-m60v.onrender.com/"
  },
  {
    title: "ShunyaGlobal",
    desc: "Freelance-built corporate website focused on clean branding, smooth animations, and production deployment.",
    tech: "Next.js • Tailwind • Framer Motion • Vercel",
    link: "https://www.shunyaglobal.com/"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-extrabold text-center mb-20"
      >
        Featured <span className="text-primary">Projects</span>
      </motion.h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {projects.map((p, i) => (
          <motion.a
            key={i}
            href={p.link}
            target="_blank"
            whileHover={{ y: -12, scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative group bg-[#1F242A] p-8 rounded-3xl border border-white/10 overflow-hidden"
          >
            {/* Glow overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

            <h3 className="text-2xl font-bold text-primary relative z-10">
              {p.title}
            </h3>

            <p className="mt-4 text-gray-300 leading-relaxed relative z-10">
              {p.desc}
            </p>

            <p className="mt-5 text-sm text-accent relative z-10">
              {p.tech}
            </p>

            <div className="mt-8 flex items-center gap-2 text-sm text-gray-300 relative z-10">
              <ExternalLink size={16} />
              View Live Project
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
