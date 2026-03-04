'use client';

import { motion } from 'motion/react';
import { Download } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-4"
    >
      <div className="bg-[#1A1A1A] text-white rounded-full px-6 py-3 flex items-center justify-between w-full max-w-6xl shadow-2xl border border-white/10">
        <div className="flex items-center gap-2 font-bold text-lg tracking-tight font-display">
          <span className="text-blue-400">✦</span> Emediong Edem
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-300">
          <Link href="/#home" className="hover:text-white transition-colors">Home</Link>
          <Link href="/#experience" className="hover:text-white transition-colors">Experience</Link>
          <Link href="/#projects" className="hover:text-white transition-colors">Projects</Link>
          <Link href="/#skills" className="hover:text-white transition-colors">Skills</Link>
          <Link href="/blogs" className="hover:text-white transition-colors">Blogs</Link>
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-blue-400 transition-colors">
            <Download size={16} /> Resume
          </a>
          <Link href="/contact" className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-5 py-2 rounded-full text-sm font-bold hover:from-blue-500 hover:to-cyan-400 transition-all flex items-center gap-2">
            Contact
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
