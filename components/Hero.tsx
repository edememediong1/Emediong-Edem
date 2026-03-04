'use client';

import { motion } from 'motion/react';
import { ArrowRight, Github, Linkedin, Code2 } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="pt-40 pb-20 px-4 max-w-6xl mx-auto relative">
      {/* Background decorative text */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 text-[15vw] font-black text-zinc-100/50 whitespace-nowrap -z-10 select-none pointer-events-none font-display">
        FULLSTACK
      </div>

      <div className="text-center max-w-4xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[1.1] text-zinc-900 font-display"
        >
         Emediong Edem <span className="inline-block w-16 h-16 md:w-24 md:h-24 bg-zinc-200 rounded-full align-middle overflow-hidden border-4 border-white shadow-lg"><Image src="/profile.jpg" alt="Portrait" width={126} height={126} className="w-full h-full object-cover" /></span> <br/>
          <span className="text-zinc-400 font-light">Software Engineer &</span><br/>
          Frontend Specialist
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto font-medium"
        >
          Building scalable, high-performance applications using React, Next.js, TypeScript, Tailwind, and API integrations.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#projects" className="bg-[#1A1A1A] text-white px-8 py-4 rounded-full font-semibold flex items-center gap-3 hover:bg-black transition-all group">
            Explore My Work
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-1 rounded-full group-hover:scale-110 transition-transform">
              <ArrowRight size={16} />
            </span>
          </a>
          <Link href="/contact" className="px-8 py-4 rounded-full font-semibold border border-zinc-300 hover:border-zinc-900 transition-colors">
            Contact Me
          </Link>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 flex flex-col md:flex-row items-center justify-between border-t border-zinc-200 pt-8"
        >
          <div className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4 md:mb-0">
            Follow Emediong online
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/edememediong1" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 hover:bg-zinc-100 transition-colors text-sm font-medium">
              <Github size={16} /> GitHub
            </a>
            <a href="https://linkedin.com/in/emediong-edem" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 rounded-full border border-zinc-200 hover:bg-zinc-100 transition-colors text-sm font-medium">
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
