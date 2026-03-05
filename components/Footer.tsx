'use client';

import { motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white pt-20 pb-10 px-4 mt-20 rounded-t-[3rem]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-20">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight font-display">
              Ready to Elevate Your Project?
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 text-zinc-400">
              <a href="tel:+2348083323258" className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                +234 808 332 3258
              </a>
              <a href="mailto:edememediong1@gmail.com" className="flex items-center gap-2 hover:text-white transition-colors">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                edememediong1@gmail.com
              </a>
            </div>
          </div>
          
          <div className="flex flex-col items-start md:items-end gap-6 max-w-sm">
            <p className="text-zinc-400 text-left md:text-right">
              Whether you want to build a new application or need help with a project, I&apos;m here to support you. Let&apos;s chat!
            </p>
            <Link href="/contact" className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-8 py-4 rounded-full font-bold flex items-center gap-3 hover:from-blue-500 hover:to-cyan-400 transition-all">
              Contact Emediong <ArrowUpRight size={20} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-zinc-800 gap-6">
          <div className="flex items-center gap-2 font-bold text-xl font-display">
            <span className="text-blue-400">✦</span> Emediong Edem
          </div>
          
          <div className="flex items-center gap-6 text-sm text-zinc-400">
            <Link href="/#home" className="hover:text-white transition-colors">Home</Link>
            <Link href="/#experience" className="hover:text-white transition-colors">Experience</Link>
            <Link href="/#projects" className="hover:text-white transition-colors">Projects</Link>
            <Link href="/blogs" className="hover:text-white transition-colors">Blogs</Link>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/edememediong1" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <Github size={18} />
            </a>
            <a href="https://linkedin.com/in/emediong-edem" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <Linkedin size={18} />
            </a>
            <a href="mailto:edememediong1@gmail.com" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:bg-white hover:text-black transition-all">
              <Mail size={18} />
            </a>
          </div>
        </div>
        
        <div className="mt-12 text-center text-zinc-600 text-sm flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Emediong Edem. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-zinc-400">Terms of Service</a>
            <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
