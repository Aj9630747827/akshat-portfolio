'use client'
import { motion } from "framer-motion"

const highlights = [
  {
    title: "Production Experience",
    desc: "Worked on real, live products used by customers, not just demos or college projects."
  },
  {
    title: "Modern UI & Animations",
    desc: "I love building smooth, animated interfaces using Framer Motion and Tailwind."
  },
  {
    title: "Performance Focused",
    desc: "Optimized Shopify and web apps to improve load times, engagement, and usability."
  },
  {
    title: "Freelance & Startup Work",
    desc: "Delivered end-to-end websites for clients, from design to deployment on Vercel."
  }
]

export default function About() {
  return (
    <section
      id="about"
      className="py-32 px-6 max-w-6xl mx-auto"
    >
      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-bold text-white"
      >
        About <span className="text-primary">Me</span>
      </motion.h2>

      {/* Main description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
        className="mt-8 max-w-3xl text-lg leading-relaxed text-gray-400"
      >
        I’m a frontend developer from <span className="text-white">IIIT Allahabad</span> who enjoys
        building <span className="text-white">modern, animated, and high-performance web interfaces</span>.
        I’ve worked on real production websites, startup products, and freelance client projects
        where quality, performance, and user experience truly matter.
        <br /><br />
        My work goes beyond just making things look good — I focus on writing clean, scalable code,
        improving page speed, and designing interfaces that feel smooth, intuitive, and polished
        across all devices.
      </motion.p>

      {/* Highlight cards */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8">
        {highlights.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -6, scale: 1.02 }}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
          >
            <h3 className="text-xl font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-3 text-gray-400 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
