'use client';
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-bg/80 backdrop-blur-md px-10 py-6 hidden md:flex justify-between items-center">
      <span className="font-bold text-lg text-primary">
        Akshat Joshi
      </span>

      <div className="flex gap-10 text-lg text-gray-300">
        <Link href="#about" className="hover:text-primary transition">About</Link>
        <Link href="#skills" className="hover:text-primary transition">Skills</Link>
        <Link href="#projects" className="hover:text-primary transition">Projects</Link>
        <Link href="#contact" className="hover:text-primary transition">Contact</Link>
      </div>
    </nav>
  );
}
