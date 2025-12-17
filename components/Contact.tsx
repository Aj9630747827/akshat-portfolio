'use client';
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 text-center">
      <motion.h2 className="text-4xl font-bold">Let’s Work Together</motion.h2>
      <p className="mt-4 text-muted">akshatjoshiiit007@gmail.com</p>

      <a
        href="mailto:akshatjoshiiit007@gmail.com"
        className="btn btn-primary mt-8 inline-block"
      >
        Contact Me
      </a>
    </section>
  );
}
