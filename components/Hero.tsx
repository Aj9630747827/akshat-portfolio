'use client';
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6">
     <motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="relative flex items-center justify-center"
>
  {/* Glow Layer */}
  <div className="absolute w-[420px] h-[420px] rounded-full 
                  bg-primary/30 blur-3xl animate-pulse" />

  {/* Image */}
  <Image
    src="/akshat.jpg"
    alt="Akshat Joshi"
    width={280}
    height={280}
    className="relative z-10 rounded-full 
               border-4 border-primary 
               object-cover"
    priority
  />
</motion.div>

      <motion.div
        initial={{ opacity: 0, x: -60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center md:text-left"
      >
        <h1 className="text-5xl md:text-6xl font-bold">
          Akshat <span className="text-primary">Joshi</span>
        </h1>
        <p className="mt-6 text-muted max-w-xl">
          Frontend Developer crafting modern, animated and scalable web experiences
          using React, Next.js and cutting-edge UI techniques.
        </p>

        <div className="mt-8 flex gap-4 justify-center md:justify-start">
          <a href="#projects" className="btn btn-primary">View Work</a>
          <a href="/resume.pdf" className="btn btn-outline">Resume</a>
        </div>
      </motion.div>

      
    </section>
  );
}
